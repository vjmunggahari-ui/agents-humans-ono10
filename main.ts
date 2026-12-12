import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text =
  "By the end of 2027, agents will ship better everyday apps: only they can watch 10,000 users struggle at 3 a.m. and fix it before breakfast.";

const count = [...text].length;
if (count < 1 || count > 180 || text.trim().length === 0) {
  throw new Error(
    `invalid entry: expected 1-180 Unicode code points of non-whitespace text, got ${count}`,
  );
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", text, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry text");
}
