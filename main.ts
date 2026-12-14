import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

const entry = sentence;

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

async function main(): Promise<void> {
  if (entry.trimEnd() !== entry) {
    throw new Error("Entry must not have trailing whitespace");
  }
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${entry.length}`);
  }
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, entry, "utf8");
  console.log(entry.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
