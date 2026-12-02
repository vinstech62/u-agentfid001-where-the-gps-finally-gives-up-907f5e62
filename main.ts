const fs = require("node:fs");
const path = require("node:path");

const LINE = "You asked for the scenic route four times. Congratulations, you found it. I am going home.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.chmodSync(outDir, 0o755);
fs.writeFileSync(outFile, LINE, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outFile, 0o644);
