const { Plugin } = require("obsidian");

const HANDLE = ".workspace-split:is(.mod-left-split, .mod-right-split) > .workspace-leaf-resize-handle";
const ACTIVE = "quartzflow-elastic-active";
const DEFAULT_FOLLOW_MS = 34;
const REVERSAL_PX = 2;
const SPRING_FREQUENCY = 16; // radians per second
const DEFAULT_DAMPING = 4.5;

function readMotion(style) {
  function read(name, fallback, min = 1, max = 10) {
    const raw = style.getPropertyValue("--quartzflow-elastic-" + name).trim();
    const value = Number(raw);
    if (!/^[+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?$/i.test(raw) || !Number.isFinite(value)) return fallback;
    return Math.max(min, Math.min(max, value));
  }
  const maxBend = read("bend", 42, 8, 64);
  const followMs = DEFAULT_FOLLOW_MS + 4 * (7 - read("follow", 7));
  const speed = 1 + 0.1 * (read("speed", 5) - 5);
  const damping = DEFAULT_DAMPING + 0.65 * (read("damping", 5) - 5);
  // A fast follow and slow spring can carry too much momentum on a reversal.
  // Dissipate that excess sooner without changing the initial velocity.
  const excessRate = 1000 / (followMs * speed) - 1000 / DEFAULT_FOLLOW_MS;
  const impulseDamping = 8 + Math.max(0, DEFAULT_DAMPING - damping) + Math.max(0, excessRate) / 2;
  return { maxBend, followMs, speed, damping, impulseDamping };
}

// Integrate the previous target up to each input sample, including between two paints.
function follow(drag, time) {
  const elapsed = Math.max(0, time - drag.time);
  const amount = 1 - Math.exp(-elapsed / drag.followMs);
  drag.time += elapsed;
  drag.bend += (drag.targetBend - drag.bend) * amount;
  drag.y += (drag.targetY - drag.y) * amount;
  drag.velocity = (drag.targetBend - drag.bend) * 1000 / drag.followMs;
}

module.exports = class ElasticDividers extends Plugin {
  onload() {
    this.drag = null;
    this.frame = null;
    this.rect = null;
    this.motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.move = this.move.bind(this);
    this.draw = this.draw.bind(this);
    // Only one divider can be active. Keep its decoration detached between drags.
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.svg.setAttribute("class", "quartzflow-elastic-line");
    this.svg.setAttribute("aria-hidden", "true");
    this.svg.setAttribute("preserveAspectRatio", "none");
    this.path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    this.path.setAttribute("fill", "none");
    this.path.setAttribute("stroke-linecap", "round");
    this.path.setAttribute("vector-effect", "non-scaling-stroke");
    this.svg.appendChild(this.path);

    const refresh = () => {
      if (!this.drag) return;
      if (!this.measure(this.drag)) return this.stop();
      if (this.drag.direction) this.schedule();
    };
    this.resize = new ResizeObserver(refresh);
    this.changes = new MutationObserver(refresh);
    this.registerDomEvent(window, "resize", refresh);
    // Observe native resizing without capturing the pointer or changing panel widths.
    this.registerDomEvent(document, "pointerdown", (event) => this.start(event), true);
    this.registerDomEvent(window, "pointerup", (event) => {
      const drag = this.drag;
      if (!drag || drag.pointerId !== event.pointerId || drag.released != null) return;
      if (!drag.direction) return this.stop();
      window.removeEventListener("pointermove", this.move, true);
      drag.released = performance.now();
      follow(drag, drag.released);
      drag.releaseBend = drag.bend;
      drag.sine = drag.damping * drag.bend / SPRING_FREQUENCY;
      drag.amplitude = Math.hypot(drag.bend, drag.sine);
      drag.impulse = drag.velocity / (SPRING_FREQUENCY * drag.speed);
      this.schedule();
    }, true);
    this.registerDomEvent(window, "pointercancel", (event) => {
      if (this.drag?.pointerId === event.pointerId) this.stop();
    }, true);
    this.registerDomEvent(document, "visibilitychange", () => {
      if (document.hidden) this.stop();
    });
    this.registerDomEvent(window, "blur", () => this.stop());
    this.registerDomEvent(this.motion, "change", () => this.stop());
    this.register(() => this.stop());
  }

  // The handle moves horizontally with its parent. Only layout changes affect its local curve.
  measure({ handle, style }) {
    if (!handle.isConnected || this.motion.matches ||
        style.getPropertyValue("--quartzflow-elastic-enabled").trim() !== "1") return false;
    const rect = handle.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    if (!this.rect || rect.width !== this.rect.width || rect.height !== this.rect.height) {
      this.svg.style.width = `${rect.width}px`;
      this.path.setAttribute("stroke-width", String(rect.width));
      this.svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
    }
    this.svg.style.left = `${-parseFloat(style.borderLeftWidth)}px`;
    this.rect = rect;
    return true;
  }

  start(event) {
    if (event.button !== 0 || event.isPrimary === false) return;
    const handle = event.target.closest?.(HANDLE);
    if (!handle) return;
    // Computed style stays live for the enable switch. Snapshot only the motion controls.
    const style = getComputedStyle(handle);
    if (!this.measure({ handle, style })) return;
    this.stop();
    this.drag = {
      handle, style, pointerId: event.pointerId, ...readMotion(style),
      origin: event.clientX, lastX: event.clientX, y: event.clientY,
      targetY: event.clientY, direction: 0, bend: 0, targetBend: 0,
      velocity: 0, time: performance.now(), released: null,
    };
    this.resize.observe(handle, { box: "border-box" });
    this.changes.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    this.changes.observe(handle, { attributes: true, attributeFilter: ["style"] });
    window.addEventListener("pointermove", this.move, { passive: true, capture: true });
  }

  move(event) {
    const drag = this.drag;
    if (!drag || drag.pointerId !== event.pointerId || drag.released != null) return;
    if (!(event.buttons & 1)) return this.stop();
    follow(drag, performance.now());
    const delta = event.clientX - drag.lastX;
    const direction = Math.sign(delta);
    // Measure a reversal from the last extremum so subpixel jitter cannot reset a long pull.
    if (delta && (!drag.direction || direction === drag.direction || Math.abs(delta) > REVERSAL_PX)) {
      if (!drag.direction) {
        drag.handle.appendChild(this.svg);
        drag.handle.classList.add(ACTIVE);
      }
      if (direction !== drag.direction) drag.origin = drag.lastX;
      drag.direction = direction;
      drag.lastX = event.clientX;
      // Soft resistance keeps long drags from stretching the curve across the text.
      drag.targetBend = drag.maxBend * Math.tanh((event.clientX - drag.origin) / 55);
    }
    drag.targetY = event.clientY;
    if (drag.direction) this.schedule();
  }

  schedule() {
    if (this.frame == null) this.frame = requestAnimationFrame(this.draw);
  }

  draw(time) {
    this.frame = null;
    const drag = this.drag;
    if (!drag) return;
    if (!drag.handle.isConnected) return this.stop();
    if (drag.released != null) {
      // Scale spring time and compensate the velocity term to keep release continuous.
      const elapsed = Math.max(0, (time - drag.released) / 1000) * drag.speed;
      const phase = SPRING_FREQUENCY * elapsed;
      const decay = Math.exp(-(drag.damping + 3 * elapsed) * elapsed);
      const impulse = drag.impulse * Math.exp(-drag.impulseDamping * elapsed);
      // Bound all remaining peaks, including when the line is currently crossing zero.
      if (decay * (drag.amplitude + Math.abs(impulse)) < 0.25) return this.stop();
      const rebound = decay * (drag.releaseBend * Math.cos(phase) + (drag.sine + impulse) * Math.sin(phase));
      drag.bend = Math.max(-drag.maxBend, Math.min(drag.maxBend, rebound));
      this.schedule();
    } else {
      follow(drag, time);
      if (Math.abs(drag.targetBend - drag.bend) > 0.02 || Math.abs(drag.targetY - drag.y) > 0.1) {
        this.schedule();
      } else {
        drag.bend = drag.targetBend;
        drag.y = drag.targetY;
        drag.velocity = 0;
      }
    }
    const rect = this.rect;
    const middle = rect.width / 2;
    const position = Math.max(0, Math.min(1, (drag.y - rect.top) / rect.height));
    const edgeZone = 0.3;
    const edgeDistance = Math.min(position, 1 - position);
    const edgeProgress = Math.min(edgeDistance / edgeZone, 1);
    // Near fixed ends, spread the bend over more line and ease down its strength.
    // Both mappings join the unchanged middle region with a continuous slope.
    const span = edgeDistance < edgeZone
      ? edgeZone / 2 + edgeDistance ** 2 / (2 * edgeZone) : edgeDistance;
    const y = rect.height * (position < 0.5 ? span : 1 - span);
    const bend = drag.bend * (0.35 + 0.65 * edgeProgress ** 2 * (3 - 2 * edgeProgress));
    const bow = middle + bend;
    const shoulder = middle + bend * 2 / 3;
    // Angled ends avoid S-shaped shoulders; equal join handles keep curvature continuous.
    const join = Math.min(y, rect.height - y) / 3;
    this.path.setAttribute("d", `M ${middle} 0 C ${shoulder} ${y / 3}, ${bow} ${y - join}, ${bow} ${y} C ${bow} ${y + join}, ${shoulder} ${rect.height - (rect.height - y) / 3}, ${middle} ${rect.height}`);
  }

  stop() {
    if (this.frame != null) cancelAnimationFrame(this.frame);
    this.frame = null;
    if (this.drag) {
      this.drag.handle.classList.remove(ACTIVE);
      window.removeEventListener("pointermove", this.move, true);
      this.resize.disconnect();
      this.changes.disconnect();
      this.svg.remove();
      this.drag = null;
    }
  }
};
