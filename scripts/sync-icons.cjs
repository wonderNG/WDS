const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const sourceDir = path.join(root, "node_modules", "@material-symbols", "svg-400", "rounded");
const sourceLicense = path.join(root, "node_modules", "@material-symbols", "svg-400", "LICENSE");
const iconDir = path.join(root, "icons", "material-symbols", "rounded");
const generatedDir = path.join(root, "icons", "generated");
const generatedEsmDir = path.join(root, "icons", "generated-esm");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "icons", "manifest.json"), "utf8"));

if (!fs.existsSync(sourceDir)) {
  throw new Error("Material Symbols source is missing. Run npm install before syncing icons.");
}

const names = [...new Set(manifest.icons)];
if (names.length !== manifest.icons.length) throw new Error("icons/manifest.json contains duplicate names.");
for (const name of names) {
  if (!/^[a-z0-9_]+$/.test(name)) throw new Error(`Invalid Material Symbols name: ${name}`);
}

function attributes(source) {
  const result = {};
  for (const match of source.matchAll(/([\w-]+)="([^"]*)"/g)) result[match[1]] = match[2];
  return result;
}

function reactAttribute(name) {
  return name === "fill-rule" ? "fillRule" : name === "clip-rule" ? "clipRule" : name;
}

function toComponent(name, svg) {
  const viewBox = svg.match(/<svg\b[^>]*\bviewBox="([^"]+)"/i)?.[1];
  const pathTags = [...svg.matchAll(/<path\b([^>]*)\/?\s*>/gi)];
  if (!viewBox || pathTags.length === 0) throw new Error(`Unexpected SVG format for ${name}.`);
  const pathNodes = pathTags.map((tag) => {
    const attrs = attributes(tag[1]);
    const serialized = Object.entries(attrs)
      .map(([key, value]) => `${JSON.stringify(reactAttribute(key))}:${JSON.stringify(value)}`)
      .join(",");
    return `React.createElement("path",{${serialized}})`;
  });
  return [
    '"use strict";',
    'const React = require("react");',
    `function ${pascalCase(name)}(props) {`,
    `  return React.createElement("svg", Object.assign({viewBox:${JSON.stringify(viewBox)},fill:"currentColor",focusable:"false"}, props), ${pathNodes.join(",")});`,
    "}",
    `module.exports = ${pascalCase(name)};`,
    "",
  ].join("\n");
}

function toEsmComponent(name, svg) {
  return toComponent(name, svg)
    .replace('const React = require("react");', 'import React from "react";')
    .replace(`module.exports = ${pascalCase(name)};`, `export default ${pascalCase(name)};`);
}

function pascalCase(name) {
  return name.split("_").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("") + "Icon";
}

fs.mkdirSync(iconDir, { recursive: true });
fs.mkdirSync(generatedDir, { recursive: true });
fs.mkdirSync(generatedEsmDir, { recursive: true });
fs.copyFileSync(sourceLicense, path.join(root, "icons", "material-symbols", "LICENSE"));

const missing = [];
for (const name of names) {
  const source = path.join(sourceDir, `${name}.svg`);
  if (!fs.existsSync(source)) {
    missing.push(name);
    continue;
  }
  const svg = fs.readFileSync(source, "utf8");
  const currentColorSvg = svg.replace(/<svg\b/, '<svg fill="currentColor"');
  fs.writeFileSync(path.join(iconDir, `${name}.svg`), currentColorSvg);
  fs.writeFileSync(path.join(generatedDir, `${name}.js`), toComponent(name, svg));
  fs.writeFileSync(path.join(generatedEsmDir, `${name}.js`), toEsmComponent(name, svg));
}
if (missing.length) throw new Error(`Unknown Material Symbols Rounded names: ${missing.join(", ")}`);

const esmImports = names.map((name) => `import ${pascalCase(name)} from "./generated-esm/${name}.js";`).join("\n");
const esmEntries = names.map((name) => `  ${JSON.stringify(name)}: ${pascalCase(name)},`).join("\n");
const indexEsm = [
  'import React from "react";', esmImports, "const glyphs = {", esmEntries, "};",
  'function Icon({name,size="m",title,className="",...props}) {',
  "  const Glyph = glyphs[name];", "  if (!Glyph) return null;",
  '  const label = title || props["aria-label"];',
  '  const classes = ["ds-icon", `ds-icon--${size}`, className].filter(Boolean).join(" ");',
  '  return React.createElement(Glyph, Object.assign({}, props, {className:classes, ...(label ? {role:props.role || "img", "aria-label":label} : {"aria-hidden":true, focusable:"false"})}));',
  "}", "const iconNames = Object.freeze(Object.keys(glyphs));", "export { Icon, iconNames };", "",
].join("\n");
fs.writeFileSync(path.join(root, "icons", "index.esm.js"), indexEsm);

const entries = names.map((name) => `  ${JSON.stringify(name)}: require("./generated/${name}.js"),`).join("\n");
const union = names.map((name) => `  | ${JSON.stringify(name)}`).join("\n");
const indexJs = [
  '"use strict";',
  'const React = require("react");',
  "const glyphs = {",
  entries,
  "};",
  "function Icon({name,size=\"m\",title,className=\"\",...props}) {",
  "  const Glyph = glyphs[name];",
  "  if (!Glyph) return null;",
  "  const label = title || props[\"aria-label\"];",
  "  const classes = [\"ds-icon\", `ds-icon--${size}`, className].filter(Boolean).join(\" \");",
  "  return React.createElement(Glyph, Object.assign({}, props, {className:classes, ...(label ? {role:props.role || \"img\", \"aria-label\":label} : {\"aria-hidden\":true, focusable:\"false\"})}));",
  "}",
  "exports.Icon = Icon;",
  "exports.iconNames = Object.freeze(Object.keys(glyphs));",
  "",
].join("\n");
const indexTypes = [
  'import type { ReactElement, SVGProps } from "react";',
  "export type IconName =",
  union + ";",
  'export type IconSize = "s" | "m" | "l";',
  "export interface IconProps extends Omit<SVGProps<SVGSVGElement>, \"name\" | \"size\"> {",
  "  name: IconName;",
  "  size?: IconSize;",
  "  title?: string;",
  "}",
  "export declare function Icon(props: IconProps): ReactElement | null;",
  "export declare const iconNames: readonly IconName[];",
  "",
].join("\n");
fs.writeFileSync(path.join(root, "icons", "index.js"), indexJs);
fs.writeFileSync(path.join(root, "icons", "index.d.ts"), indexTypes);
console.log(`Generated ${names.length} Material Symbols Rounded React icons and local SVG assets.`);
