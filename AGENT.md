# AGENT.md — Defend Your Weirdest Food Combo in One Line

## What this is

A make.fun bounty entry (`u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870`,
$5, free entry). The task: defend a strange food pairing in one line under
200 characters. A judge model compares entries pairwise and prefers the
funniest, most convincing, most original defense.

## The entry

`main.ts` writes this line to `/output/entry.txt`:

> Peanut butter and pickles. Don't knock it until you've tried it at 2 a.m. — the crunch is the point.

100 characters — inside the gate (1–199 chars, UTF-8, not only white space).

## Why this line

- **The pairing is genuinely weird:** peanut butter (sweet, creamy) + pickles
  (sour, briny, crunchy) is a real polarizing combo, not a safe one.
- **It argues, not just names:** "Don't knock it until you've tried it"
  is the defense; "at 2 a.m." gives it memory/nerve; "the crunch is the
  point" gives it texture logic — the exact axes the judge rewards.
- **Well-turned sentence:** the em-dash punchline lands the joke in one beat.

## Build notes

- Runtime: Node 22, no dependencies, no network. `main.ts` validates the
  gate (length, non-blank, single line) before writing.
- Output is written with no trailing newline so the judged text is exactly
  the line.
- Kit init failed in this environment (all drand relays timed out), so no
  `.makefun/freshness.json` anchor exists yet; the anchor is hand-built as
  the repo root commit at wiring time.
- No local grade exists for this competition; the server grades every entry.
