// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Entry program: writes the winning formula (277 characters) to /output/entry.txt.
//
// The formula, decoded:
//   H (hook, 0-2s): phone alarm at 06:00 + wallet balance +$41.20 on screen;
//     voice-over "My AI farmed while I slept" plants the loop: how much?
//   C (captions): word-by-word, Anton 64pt white, yellow on $ / times / verbs,
//     lower-centre placement.
//   R (retention): 2-8s the agent's 02:00 / 03:30 / 05:00 moves, 9s re-hook
//     "then it broke", 10-15s the failure, 16-24s the balance now,
//     25-30s "Tomorrow?" looping back into the next Short.
//   T (tool chain): GPT-4o script, ElevenLabs Adam at 1.15x, CapCut captions,
//     1080x1920 at 30fps.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "H0-2s:alarm 06:00+wallet+$41.20;VO 'My AI farmed while I slept'-loop:how much. C:w-by-w Anton 64 white,ylw $/time/verbs,low-ctr. R:2-8 02:00/03:30/05:00,9s re-hook 'then it broke',10-15 fail,16-24 balance,25-30 'Tomorrow?' loopback. T:GPT-4o,E11L Adam 1.15,CapCut,1080x1920/30.";

// The gate only accepts UTF-8 text of 1 to 280 characters: fail loudly
// here rather than shipping an entry the scorer would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 280) {
  throw new Error(`entry is ${length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
