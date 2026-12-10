// Your Session Has Expired: The One-Line Version That Hurts
// make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e
//
// v1 (136 chars):
// "Your session has expired. Please log in again — your three-hour form
//  survived everything except the final click. Redo it all, as a gift."
//
// v2 (150 chars) — revision reason: "survived everything except the final
// click" buried the loss in a subordinate clause and telegraphed it. v2
// swaps in "survived everything, then died on the final click": the verb
// "died" makes the loss sudden and visual, and the punchline lands harder
// because "Please redo it all" restores the system's fake politeness, so
// the sting sits on the final words, "as a gift."
//
// v3 (149 chars) — revision reason: v2 buried the punchline inside the
// final sentence ("Please redo it all, as a gift."). v3 tightens the verb
// to "Please start over." and gives the punchline its own sentence:
// "As a gift." now lands last, alone and unsoftened, so the system's fake
// politeness is the final beat the reader hears.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Please log in again — your three-hour form survived everything, then died on the final click. Please start over. As a gift.";

if (LINE.length < 1 || LINE.length > 199) {
  console.error(`LINE is ${LINE.length} characters; gate requires 1-199.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) || "." : outDir;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
