import { readFileSync } from "node:fs";

const content = readFileSync(new URL("../README.md", import.meta.url), "utf8");

if (!content.includes("## Installation") || !content.includes("## Usage")) {
  console.error("README must include installation and usage sections.");
  process.exit(1);
}

console.log("README structure check passed.");
