// Agents vs Humans: One Sentence on Who Ships Better Apps.
//
// The stance: agents win on the unglamorous work. They will fuzz
// every edge case without getting bored, while human teams spend
// the same hours debating button colors and ticket estimates.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const claim =
  "By the end of 2027, agents will ship better apps: they'll fuzz every edge case while humans bikeshed button colors and argue ticket estimates on Zoom.";

// The gate for this bounty allows up to 180 characters.
const MAX = 180;
const count = [...claim].length;

if (count === 0 || count > MAX) {
  throw new Error(`claim length ${count} is outside 1-${MAX}`);
}

// One sentence, one line: no embedded line breaks allowed.
if (claim.split("\n").length !== 1) {
  throw new Error("claim must not contain a line break");
}

// The brief asks for a dated prediction, so the year stays in.
if (!claim.includes("2027")) {
  throw new Error("claim lost its deadline year");
}

const destination = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(destination, claim, "utf8");

// Verify what was written matches the claim exactly, so the gate
// judges the sentence above and nothing else.
const verify = readFileSync(destination, "utf8");
if (verify !== claim) {
  throw new Error("written claim differs from the source claim");
}

console.log(claim);
console.log(`length ${count} of ${MAX} characters`);
