const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const source = path.join(root, "icons");
const target = path.join(root, "dist", "icons");
fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(path.join(target, "generated"), { recursive: true });
for (const name of ["index.js", "index.d.ts"]) {
  fs.copyFileSync(path.join(source, name), path.join(target, name));
}
for (const entry of fs.readdirSync(path.join(source, "generated"))) {
  if (entry.endsWith(".js")) fs.copyFileSync(path.join(source, "generated", entry), path.join(target, "generated", entry));
}
