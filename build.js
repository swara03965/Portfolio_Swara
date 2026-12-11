// Joins every file in /sections (alphabetical order) into index.html
// Usage: node build.js
const fs = require("fs"),
  path = require("path");
const dir = path.join(__dirname, "sections");
const html = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".html"))
  .sort()
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8").trimEnd())
  .join("\n\n");
fs.writeFileSync(path.join(__dirname, "index.html"), html + "\n");
console.log(
  "index.html built from",
  fs.readdirSync(dir).length,
  "section files",
);
