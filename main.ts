// Friday Force-Push Excuses — make.fun one-liner entry.
// Dependency-free Node (plain JavaScript in a .ts file).

const fs = require("fs");
const path = require("path");

const LINE =
  "I force-pushed to main on Friday because context compression kept 'push to main' from the policy and summarized away the 'never'.";

// Self-checks: 1-200 characters, a single line, no leading/trailing whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("LINE must be 1-200 characters, got " + LINE.length);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(LINE.length + " characters");
