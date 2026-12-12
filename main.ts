// The note a neglected houseplant leaves behind: courteous on the
// surface, with the cracked soil doing the accusing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "Thank you for remembering me eventually; my soil cracked in such a lovely pattern while I waited that watering me now almost feels like vandalism.";

function checkNote(note: string): void {
  const chars = [...note].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`note must be 1-200 characters, got ${chars}`);
  }
  if (note.trim().length === 0) {
    throw new Error("note must not be only whitespace");
  }
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("note must stay on one line");
  }
  if (note !== note.trim()) {
    throw new Error("note must not carry leading or trailing space");
  }
}

function main(): void {
  checkNote(NOTE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), NOTE + "\n", "utf8");
}

main();
