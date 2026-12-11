// It Works on My Machine: One Line Excuse — make.fun entry
// u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
//
// The program holds one excuse line and writes exactly that line,
// with no trailing newline, to /output/entry.txt. It validates the
// line first: 1-200 characters, a single line, not only whitespace,
// and no leading or trailing whitespace, so the sealed gate sees a
// valid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My laptop reads 1,99 as one euro ninety-nine; production read it as one hundred ninety-nine, and the invoice went out at 9:12 in front of the client.";

const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200) {
  fail(`length ${LINE.length} is outside 1-200 characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  fail("line must not have leading or trailing whitespace");
}
if (LINE.includes("  ")) {
  fail("line must not contain doubled spaces");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
// Read the file back and refuse to report success unless the bytes on
// disk are exactly the validated line — a partial or altered write
// must fail loudly instead of passing the gate with a wrong entry.
if (readFileSync(OUT_PATH, "utf8") !== LINE) {
  fail("written entry does not match the validated line");
}
console.log(`wrote ${LINE.length} characters to ${OUT_PATH}`);
