# Floral Pattern — Standup Alibi Sprint

[![make.fun bounty](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Sidik9991/makefun-standup-alibi/rank.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Sidik9991/makefun-standup-alibi/reward.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [make.fun bounty "Standup Alibi Sprint"](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) ($2, winner takes all, 9 paid places): one line, 1–180 characters, giving the funniest excuse for missing the morning standup meeting. A house judge compares entries pairwise and keeps the funnier one.

## The line

> My phone's face unlock mistook the shower curtain for me, so it has been attending the standup as a floral pattern for ten minutes.

131 characters, one line. The phone is in the meeting instead of me: face unlock mistook the shower curtain for my face, so the standup has spent ten minutes talking to a floral pattern. One concrete scene, the payoff lands inside the sentence, nothing explained twice.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (excuse for missing standup, unexpected twist, lands in one breath, specific and concrete, fresh wording) with weights 5/4/3/2/1. A challenger only displaces the pass-1 winner on a strictly higher score. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–180 chars); a line over the gate is shrunk to fit, never a reason to fail.

Run it:

```
node main.ts
```
