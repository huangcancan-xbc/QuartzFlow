import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const SRC = join(ROOT, "src");
export const FONTS = join(ROOT, "QuartzFlow", "fonts");
export const FONT_MODULE = "01-fonts.json";

// All weights use the same Unicode subsets, in the same fallback order.
function fontFaces({ faces, ranges }) {
  const notice = `/*! Source Sans Pro © 2010, 2012, 2014 Adobe Systems Incorporated, reserved name "Source" (SIL OFL 1.1).
Roboto Mono © 2015 Google Inc. All Rights Reserved (Apache-2.0). See QuartzFlow/fonts/ for license texts. */`;
  const rules = faces.flatMap(({ family, weight, local }) => {
    const prefix = family.toLowerCase().replaceAll(" ", "-") + "-" + weight;
    const sources = local.map(name => `local("${name}")`).join(", ");
    return Object.entries(ranges).map(([subset, range]) => `@font-face {
  font-family: "${family}";
  font-style: normal;
  font-weight: ${weight};
  src: ${sources}, url("./fonts/${prefix}-${subset}.woff2") format("woff2");
  unicode-range: ${range};
}`);
  });
  return [notice, ...rules].join("\n");
}

// Read on each call so watch mode also picks up changes to the font map.
export function readModules() {
  return readdirSync(SRC, { recursive: true, encoding: "utf8" })
    .map(path => path.replaceAll("\\", "/"))
    .filter(rel => rel.endsWith(".css") || rel === FONT_MODULE)
    .sort()
    .map(rel => {
      const source = readFileSync(join(SRC, rel), "utf8").replaceAll("\r\n", "\n");
      return { rel, raw: rel === FONT_MODULE ? fontFaces(JSON.parse(source)) : source };
    });
}
