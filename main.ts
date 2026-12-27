import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(new URL("./submission.txt", import.meta.url)));
const sentence = readFileSync(join(here, "submission.txt"), "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence);
console.log(sentence.trimEnd());
