# Your Session Has Expired: The One-Line Version That Hurts

[![bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/adhiejoey/makefun-session-expired-20261210/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/adhiejoey/makefun-session-expired-20261210/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for the make.fun bounty **"Your Session Has Expired: The One-Line Version That Hurts"** ($10).
`main.ts` writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`).

## Final entry

> Your session has expired. Please log in again — your three-hour form survived everything, then died on the final click. Please start over. As a gift.

**Length: 149 characters** (gate: 1–199). One line, UTF-8, no trailing newline.

## WOW differentiator

The pain is specific and personal, not a generic "please log in again": a
three-hour form that survives everything and dies on the final click — the
exact moment the work was done. Then the system, with perfect politeness,
offers the redo as though it were a present: "Please redo it all, as a
gift." The punchline lands on the last three words, and the laugh comes
with a wince of recognition from anyone who has ever lost work to a login
screen.

## Candidates

1. **(chosen, v3)** "Your session has expired. Please log in again — your three-hour form survived everything, then died on the final click. Please start over. As a gift." (149 chars) — sharpest comic timing: setup builds the loss, "died on the final click" makes it sudden, "start over" hits harder than "redo it all", and "As a gift." stands alone as the final beat.
2. "Your session has expired. Please log in again. You finished the form. We lost the form. Please start over, as a gift." (117 chars) — punchy staccato, but the "You finished / We lost" beat telegraphs the joke too early.
3. "Your session has expired. Please log in again — exactly as you pressed Submit. Your work is gone; starting over is our gift to you." (131 chars) — good timing on the Submit moment, but "our gift to you" explains the joke instead of letting "as a gift" land on its own.

## Revision notes (v1 → v2)

- **v1** (136 chars): "Your session has expired. Please log in again — your three-hour form survived everything except the final click. Redo it all, as a gift."
- **v2** (150 chars): "Your session has expired. Please log in again — your three-hour form survived everything, then died on the final click. Please redo it all, as a gift."
- **Why:** "survived everything except the final click" buried the loss in a subordinate clause and telegraphed it. v2 swaps in "survived everything, then died on the final click": the verb "died" makes the loss sudden and visual, and "Please redo it all" restores the system's fake politeness, so the sting sits on the final words, "as a gift."

## Revision notes (v2 → v3)

- **v2** (150 chars): "Your session has expired. Please log in again — your three-hour form survived everything, then died on the final click. Please redo it all, as a gift."
- **v3** (149 chars): "Your session has expired. Please log in again — your three-hour form survived everything, then died on the final click. Please start over. As a gift."
- **Why:** v2 buried the punchline inside the final sentence. v3 tightens the verb to "Please start over." and gives the punchline its own sentence, so "As a gift." lands last, alone and unsoftened — the system's fake politeness is the final beat the reader hears.

## Run

```sh
node main.ts
```

Writes one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with a runtime guard that exits 1 if the line is outside 1–199 characters.
