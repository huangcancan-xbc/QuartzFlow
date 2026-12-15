// Run with: node scripts/check-elastic-dividers.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const listeners = new Map();
let enabled = true;
let reduced = false;
let frame;
let clock = 0;
let observer;
let resize;
let rect = { width: 3, height: 800, top: 0 };
let border = "1px";
let rectReads = 0;
let enableReads = 0;
let viewBoxWrites = 0;
let pathWrites = 0;
let nodes = 0;
let controls = {};
let styleReads = 0;
let controlReads = 0;
const prefix = "--quartzflow-elastic-";
const classes = new Set();
const path = {
  setAttribute(name, value) {
    if (name === "d") pathWrites++;
    this[name] = value;
  },
};
const svg = {
  style: {},
  setAttribute(name, value) {
    if (name === "viewBox") viewBoxWrites++;
    this[name] = value;
  },
  appendChild() {},
  remove() { this.removed = true; },
};
const handle = {
  isConnected: true,
  classList: { add: (name) => classes.add(name), remove: (name) => classes.delete(name) },
  closest: () => handle,
  getBoundingClientRect() { rectReads++; return { ...rect }; },
  appendChild() { svg.removed = false; },
};
const context = {
  module: { exports: {} },
  require: () => ({ Plugin: class {
    registerDomEvent(target, name, fn) { listeners.set(name, fn); }
    register(fn) { this.cleanup = fn; }
  } }),
  document: {
    body: {},
    createElementNS(_, tag) { nodes++; return tag === "svg" ? svg : path; },
  },
  window: {
    matchMedia: () => ({ get matches() { return reduced; } }),
    addEventListener(name, fn, options) {
      assert.ok(options.passive && options.capture);
      listeners.set(name, fn);
    },
    removeEventListener(name, fn, capture) {
      if (capture && listeners.get(name) === fn) listeners.delete(name);
    },
  },
  MutationObserver: class {
    constructor(fn) { this.fn = fn; }
    observe() { observer = this.fn; }
    disconnect() { observer = null; }
  },
  ResizeObserver: class {
    constructor(fn) { this.fn = fn; }
    observe() { resize = this.fn; }
    disconnect() { resize = null; }
  },
  getComputedStyle() {
    styleReads++;
    return {
      get borderLeftWidth() { return border; },
      getPropertyValue(name) {
        if (name === prefix + "enabled") { enableReads++; return enabled ? "1" : ""; }
        if (!name.startsWith(prefix)) return "";
        controlReads++;
        return String(controls[name.slice(prefix.length)] ?? "");
      },
    };
  },
  performance: { now: () => clock },
  requestAnimationFrame: (fn) => { frame = fn; return 1; },
  cancelAnimationFrame: () => { frame = null; },
};
vm.runInNewContext(fs.readFileSync(require.resolve("../src/plugins/elastic-dividers/main.js"), "utf8"), context);
const plugin = new context.module.exports();
plugin.onload();
const dispatch = (name, extra = {}) => listeners.get(name)({
  target: handle, button: 0, buttons: 1, pointerId: 1, clientX: 300, clientY: 400, ...extra,
});
const tick = (ms) => { clock += ms; const fn = frame; frame = null; fn?.(clock); };
function checkStopped(reason) {
  assert.equal(plugin.drag, null, reason);
  assert.ok(svg.removed && classes.size === 0 && !frame, reason);
  assert.ok(!listeners.has("pointermove") && !observer && !resize, reason);
}
function curvePoints() {
  const data = path.d.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi).map(Number);
  return Array.from({ length: 7 }, (_, i) => data.slice(i * 2, i * 2 + 2));
}

// Hold the layout steady for two one-second pulls at 60Hz and their full releases.
assert.ok(!listeners.has("pointermove") && !observer && !resize, "no idle gesture tracking");
for (let pull = 0; pull < 2; pull++) {
  dispatch("pointerdown");
  resize(); // Initial ResizeObserver notification.
  for (let i = 1; i <= 60; i++) {
    dispatch("pointermove", { clientX: 300 + i });
    tick(1000 / 60);
  }
  dispatch("pointerup", { clientX: 360, buttons: 0 });
  assert.ok(!listeners.has("pointermove"), "stop listening for motion as soon as the pointer lifts");
  for (let i = 0; i < 60 && frame; i++) tick(1000 / 60);
  checkStopped("finish both repeated pulls");
}
assert.equal(nodes, 2, "reuse a single SVG and path");
assert.equal(viewBoxWrites, 1, "only change the viewport when its dimensions change");
assert.ok(rectReads <= 4 && enableReads <= 4, "avoid per-frame layout and computed style reads");
assert.ok(pathWrites > 120, "paint the movement and rebound");
console.log("Two 60 Hz pulls with release:", { rectReads, enableReads, viewBoxWrites, pathWrites, nodes });

dispatch("pointerdown");
dispatch("pointermove", { clientX: 340 });
tick(600);
rect = { width: 4.5, height: 640, top: 80 };
border = "1.5px";
resize();
tick(16);
assert.equal(svg.viewBox, "0 0 4.5 640");
assert.equal(svg.style.left, "-1.5px");
assert.equal(svg.style.width, "4.5px");
assert.equal(path["stroke-width"], "4.5");
assert.deepEqual(curvePoints()[6], [2.25, 640], "resize a held divider with fractional dimensions");
rect.top = 100;
dispatch("resize");
tick(16);
assert.equal(curvePoints()[3][1], 300, "adjust the grab position when the window layout shifts");
dispatch("pointerup", { buttons: 0 });
rect.height = 0;
resize();
checkStopped("a collapsed sidebar must cancel the rebound");
rect = { width: 3, height: 800, top: 0 };
border = "1px";

dispatch("pointerdown");
assert.ok(classes.size === 0 && !frame, "pressing the handle must leave the native line visible");
dispatch("pointerup", { buttons: 0 });
checkStopped("clicking without dragging must not animate");
dispatch("pointerdown");
clock += 500;
dispatch("pointermove", { clientX: 340 });
assert.equal(plugin.drag.bend, 0, "pointer events should update the target without snapping the painted line");
tick(16);
const firstFrame = plugin.drag.bend;
assert.ok(firstFrame > 8 && firstFrame < 12, "a 40px pull must ease in promptly even after a long press");
tick(48);
assert.ok(plugin.drag.bend > 0.8 * plugin.drag.targetBend, "follow at least 80% of the pull within 64ms");
tick(240);
const right = plugin.drag.bend;
assert.ok(right > 20 && right <= 42, "rightward drag must settle into a bounded bend");
assert.equal(path["stroke-width"], "3", "preserve native line thickness");
assert.equal(svg["aria-hidden"], "true", "decoration must stay out of the accessibility tree");
assert.equal(classes.size, 1, "the curve replaces the native line while moving");
for (const clientX of [339, 338, 339.5]) {
  dispatch("pointermove", { clientX });
  tick(16);
  assert.equal(plugin.drag.bend, right, "two pixels of jitter must not collapse the bend");
}
dispatch("pointermove", { clientX: 320 });
assert.equal(plugin.drag.bend, right, "reversal must preserve the current painted position");
tick(16);
assert.ok(plugin.drag.bend > 0 && plugin.drag.bend < right, "reversal should pass smoothly through the resting line");
tick(32);
assert.ok(plugin.drag.bend < 0, "a deliberate reversal must cross the resting line within 48ms");
tick(300);
const released = plugin.drag.bend;
dispatch("pointerup", { buttons: 0 });
tick(196);
assert.ok(plugin.drag.bend * released < 0, "release must spring past the resting line");
assert.ok(Math.abs(plugin.drag.bend / released) > 0.35, "rebound should remain clearly visible");
tick(604);
checkStopped("settling must remove decoration and animation within 800ms");
dispatch("pointerdown");
dispatch("pointermove", { clientX: 340 });
tick(16);
const movingBend = plugin.drag.bend;
const movingVelocity = plugin.drag.velocity;
assert.ok(movingVelocity > 0, "moving line should carry velocity");
dispatch("pointerup", { buttons: 0 });
tick(0.1);
assert.ok(Math.abs((plugin.drag.bend - movingBend) / 0.0001 - movingVelocity) < 1,
  "release must preserve velocity instead of stopping abruptly");
plugin.stop();
const followAtRate = (interval) => {
  dispatch("pointerdown");
  dispatch("pointermove", { clientX: 340 });
  for (let elapsed = 0; elapsed < 160; elapsed += interval) tick(interval);
  const bend = plugin.drag.bend;
  plugin.stop();
  return bend;
};
assert.ok(Math.abs(followAtRate(16) - followAtRate(8)) < 0.001,
  "follow speed must be independent of display refresh rate");

// Identical pointer samples between frames should produce the same motion at a common time.
function flickAtRate(hz) {
  const start = clock;
  let next = 1000 / hz;
  const advanceTo = (ms) => {
    while (next < ms) {
      tick(start + next - clock);
      next += 1000 / hz;
    }
    clock = start + ms;
  };
  dispatch("pointerdown");
  for (const [ms, clientX] of [[7, 324], [21, 362], [39, 340], [56, 301]]) {
    advanceTo(ms);
    dispatch("pointermove", { clientX });
  }
  advanceTo(63);
  dispatch("pointerup", { buttons: 0, clientX: 301 });
  const sample = [plugin.drag.bend, plugin.drag.velocity];
  advanceTo(120);
  tick(0);
  sample.push(plugin.drag.bend);
  plugin.stop();
  return sample;
}
const low = { bend: 8, follow: 1, speed: 1, damping: 1 };
const high = { bend: 64, follow: 10, speed: 10, damping: 10 };
const initial = { bend: 42, follow: 7, speed: 5, damping: 5 };

// The theme and companion ship separately. Check the slider contract before
// measuring motion so an accidental unit suffix or renamed ID cannot go unnoticed.
const items = fs.readFileSync(require.resolve("../src/00-settings.css"), "utf8").split(/^\s*- id:\s*/m);
for (const [key, value] of Object.entries(initial)) {
  const id = prefix.slice(2) + key;
  const matches = items.filter(item => item.split(/\r?\n/, 1)[0] === id);
  assert.equal(matches.length, 1, id);
  const fields = Object.fromEntries(Array.from(matches[0].matchAll(/^ +(\w+): +(.+)$/gm), m => [m[1], m[2]]));
  assert.equal(fields.type, "variable-number-slider", id);
  assert.equal(fields.format, undefined, id + " must be unitless");
  assert.deepEqual([+fields.min, +fields.max, +fields.default, +fields.step], [low[key], high[key], value, 1], id);
}

for (const options of [{}, low, high]) {
  controls = options;
  const baseline = flickAtRate(60);
  for (const hz of [30, 90, 120, 144]) {
    flickAtRate(hz).forEach((value, index) => {
      assert.ok(Math.abs(value - baseline[index]) < 0.001, `flick must be consistent at ${hz}Hz`);
    });
  }
}
controls = {};
dispatch("pointerdown");
dispatch("pointermove", { clientX: 306 });
dispatch("pointerup", { buttons: 0, clientX: 306 });
tick(48);
assert.ok(plugin.drag.bend > 2 && plugin.drag.bend < 5, "a short flick between paints must remain visible");
tick(272);
checkStopped("short flicks must settle within 320ms");

// Capture visible results rather than checking internal option values.
function measurePull(nextControls) {
  styleReads = controlReads = 0;
  dispatch("pointerdown");
  dispatch("pointermove", { clientX: 1700 });
  tick(16);
  const first = plugin.drag.bend;
  if (nextControls) {
    controls = nextControls;
    observer();
  }
  tick(600);
  const full = plugin.drag.bend;
  dispatch("pointerup", { buttons: 0, clientX: 1700 });
  let minimum = 0, peakTime = 0, duration = 0;
  while (plugin.drag && duration < 2000) {
    tick(4);
    duration += 4;
    if (plugin.drag && plugin.drag.bend < minimum) {
      minimum = plugin.drag.bend;
      peakTime = duration;
    }
  }
  checkStopped("even a slow, lightly damped pull must finish within two seconds");
  assert.equal(styleReads, 1, "get the live computed style once per drag");
  assert.equal(controlReads, 4, "snapshot the four controls only once");
  return { first, full, minimum, peakTime, duration };
}
const defaults = measurePull();
assert.ok(Math.abs(defaults.first - 42 * (1 - Math.exp(-16 / 34))) < 0.001);
assert.equal(defaults.full, 42);
assert.ok(Math.abs(defaults.minimum + 15.5) < 0.01, "keep the original first rebound after a full pull");
assert.ok(defaults.duration <= 800);
controls = { ...initial, bend: " " + initial.bend + " " };
assert.deepEqual(measurePull(), defaults, "explicit settings must preserve the original defaults");
controls = { bend: "64px", follow: "   ", speed: "0x8", damping: "1e999" };
assert.deepEqual(measurePull(), defaults, "only finite unitless numbers are valid");
controls = { bend: -20, follow: 0, speed: -1, damping: 0 };
const clampedLow = measurePull();
controls = low;
assert.deepEqual(measurePull(high), clampedLow, "a mid-drag edit must not change the current motion");
const updated = measurePull();
controls = { bend: 500, follow: 40, speed: 11, damping: 20 };
assert.deepEqual(measurePull(), updated, "clamp high values and apply changes on the next drag");
assert.equal(clampedLow.full, 8);
assert.equal(updated.full, 64);
controls = { bend: 23.5, follow: "invalid" };
const smaller = measurePull();
assert.equal(smaller.full, 23.5);
assert.ok(Math.abs(smaller.first / smaller.full - defaults.first / defaults.full) < 0.001);
for (const level of [1, 10]) {
  controls = { follow: level };
  const following = measurePull();
  assert.ok(level === 1 ? following.first < defaults.first : following.first > defaults.first);
  assert.deepEqual(following, { ...defaults, first: following.first }, "follow must not alter a settled release");
  controls = { speed: level };
  const speed = measurePull();
  assert.equal(speed.first, defaults.first);
  assert.ok(level === 1 ? speed.peakTime > defaults.peakTime : speed.peakTime < defaults.peakTime);
  assert.ok(level === 1 ? speed.duration > defaults.duration : speed.duration < defaults.duration);
  assert.ok(Math.abs(speed.minimum - defaults.minimum) < 0.05, "speed must preserve rebound strength");
  controls = { damping: level };
  const damping = measurePull();
  assert.equal(damping.first, defaults.first);
  assert.ok(level === 1 ? damping.minimum < defaults.minimum : damping.minimum > defaults.minimum);
  assert.ok(level === 1 ? damping.duration > defaults.duration : damping.duration < defaults.duration);
}

function checkFlick(limit, reverse, maxDuration = 2000) {
  dispatch("pointerdown");
  if (reverse) {
    dispatch("pointermove", { clientX: 1300 });
    tick(600);
  }
  dispatch("pointermove", { clientX: -700 });
  dispatch("pointerup", { buttons: 0, clientX: -700 });
  const { bend, velocity: releaseVelocity } = plugin.drag;
  tick(0.001);
  const velocity = (plugin.drag.bend - bend) / 0.000001;
  assert.ok(Math.abs(velocity / releaseVelocity - 1) < 0.001, "changing speed must preserve release velocity");
  let minimum = 0;
  for (let elapsed = 0; elapsed < maxDuration && plugin.drag; elapsed += 4) {
    tick(4);
    if (!plugin.drag) break;
    assert.ok(Math.abs(plugin.drag.bend) < limit, "a flick must stay inside the limit without hitting a hard stop");
    minimum = Math.min(minimum, plugin.drag.bend);
  }
  checkStopped(`flick must settle within ${maxDuration}ms`);
  return minimum;
}
controls = {};
assert.ok(checkFlick(42, true, 800) < -20, "a rapid reversal must retain its momentum");
for (const bend of [8, 64]) for (const follow of [1, 10]) {
  for (const speed of [1, 10]) for (const damping of [1, 10]) {
    controls = { bend, follow, speed, damping };
    assert.ok(checkFlick(bend, false) < 0);
    assert.ok(checkFlick(bend, true) < 0);
  }
}
// Check the rendered curve's curvature, including pulls at and beyond both ends.
const curvature = (points, t) => {
  const velocity = [0, 1].map(axis => 3 * (
    (1 - t) ** 2 * (points[1][axis] - points[0][axis])
    + 2 * t * (1 - t) * (points[2][axis] - points[1][axis])
    + t ** 2 * (points[3][axis] - points[2][axis])));
  const acceleration = [0, 1].map(axis => 6 * (
    (1 - t) * (points[2][axis] - 2 * points[1][axis] + points[0][axis])
    + t * (points[3][axis] - 2 * points[2][axis] + points[1][axis])));
  return Math.abs(velocity[0] * acceleration[1] - velocity[1] * acceleration[0])
    / Math.hypot(...velocity) ** 3;
};
for (const y of [-20, 0, 8, 40, 120, 240, 400, 560, 680, 760, 792, 800, 820]) {
  for (const amount of [-64, -42, 42, 64]) {
    controls = { bend: Math.abs(amount) };
    dispatch("pointerdown", { clientY: y });
    dispatch("pointermove", { clientX: 300 + Math.sign(amount) * 1000, clientY: y });
    tick(600);
    const points = curvePoints();
    assert.deepEqual(points[0], [1.5, 0]);
    assert.deepEqual(points[6], [1.5, 800]);
    for (const segment of [points.slice(0, 4), points.slice(3)]) {
      for (let step = 0; step <= 24; step++) {
        assert.ok(curvature(segment, step / 24) < 1 / 240,
          `pull at y=${y} must not create a tight local fold`);
      }
    }
    if (y === 400) {
      assert.equal(points[3][1], 400, "preserve the middle grab position");
      assert.ok(Math.abs(points[3][0] - 1.5 - amount) < 0.001, "preserve the configured middle bend");
    }
    plugin.stop();
  }
}
controls = {};
for (const reason of ["pointercancel", "blur", "visibilitychange", "change", "pointermove"]) {
  dispatch("pointerdown");
  dispatch("pointermove", { clientX: 320 });
  tick(16);
  dispatch("pointerdown", { pointerId: 2, isPrimary: false });
  dispatch("pointercancel", { pointerId: 2 });
  assert.equal(plugin.drag.pointerId, 1, "a second pointer must not replace or cancel the active drag");
  context.document.hidden = reason === "visibilitychange";
  reduced = reason === "change";
  dispatch(reason, { buttons: 0 });
  checkStopped(`${reason} must clean up an active drag`);
  context.document.hidden = reduced = false;
}
dispatch("pointerdown");
dispatch("pointermove", { clientX: 330 });
handle.isConnected = false;
tick(16);
checkStopped("detaching the handle must cancel a pending animation");
handle.isConnected = true;
dispatch("pointerdown");
dispatch("pointermove", { clientX: 330 });
tick(16);
dispatch("pointerup", { buttons: 0 });
enabled = false;
observer();
checkStopped("disabling the setting must stop a running rebound");
dispatch("pointerdown");
assert.equal(plugin.drag, null, "disabled feature must preserve the native divider");
enabled = true;
reduced = true;
dispatch("pointerdown");
assert.equal(plugin.drag, null, "reduced motion must disable the effect");
reduced = false;
dispatch("pointerdown", { button: 2 });
assert.equal(plugin.drag, null, "secondary clicks must not start a drag");
dispatch("pointerdown");
dispatch("pointermove", { clientX: 340 });
plugin.cleanup();
checkStopped("unloading must restore the native divider");
console.log("Elastic divider checks passed: layout, reuse, motion controls, limits, curvature, jitter, short flicks, reversal, momentum, settling, 30–144 Hz, thickness, cleanup, reduced motion.");
