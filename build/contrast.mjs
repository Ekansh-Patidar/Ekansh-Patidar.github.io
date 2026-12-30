// Checks WCAG contrast of the colour tokens in assets/css/site.css, both themes.
// Run: node build/contrast.mjs   (exits 1 if any pair fails)
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../assets/css/site.css", import.meta.url), "utf8");
const block = (sel) => {
  const i = css.indexOf(sel);
  const body = css.slice(css.indexOf("{", i) + 1, css.indexOf("}", i));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
};
const themes = { dark: block('[data-theme="dark"]'), light: block('[data-theme="light"] {') };

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [foreground, background, minimum]; 4.5 for body text, 3 for large text / UI.
const accents = ["product", "ai", "data", "eng"];
const pairs = [];
for (const bg of ["surface-0", "surface-1", "surface-2"]) {
  for (const fg of ["text", "text-muted", "text-faint", "success"]) pairs.push([fg, bg, 4.5]);
  for (const a of accents) pairs.push([`accent-${a}`, bg, 4.5]);
}
for (const a of accents) pairs.push(["on-accent", `accent-${a}`, 4.5], ["on-accent", `accent-${a}-2`, 3]);
pairs.push(["text", "surface-3", 4.5], ["text-muted", "surface-3", 4.5]);

let fails = 0;
for (const [name, t] of Object.entries(themes)) {
  console.log(`\n${name}`);
  for (const [fg, bg, min] of pairs) {
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) fails++;
    console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}  ${fg} on ${bg} (needs ${min})`);
  }
}
console.log(fails ? `\n${fails} failing pair(s)` : "\nall pairs pass AA");
process.exit(fails ? 1 : 0);
