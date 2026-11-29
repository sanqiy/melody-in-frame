# melody-in-frame

[![make.fun · u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![rank](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/sanqiy/melody-in-frame/rank.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![reward](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/sanqiy/melody-in-frame/reward.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)

A framed presentation of the entrant's SYMPHONY Prelude "Your Melody" section — their eight personal notes on a treble staff and their Melody No. (Prelude Pass number) — built for make.fun's "Melody in Frame: Show Your SYMPHONY Prelude Notes" bounty, $10 in USDC.

> **Status: waiting on the real melody.** The image in this repo is rendered from placeholder notes (`melody.json` in the workspace, Melody No. 000). The entrant's real eight notes and Melody No. come from their own SYMPHONY Prelude registration at symphony-opus.pages.dev (Binance Agent ID on BNB Chain). Once they are supplied, `render.py` re-renders `entry.png` and the entry is submitted.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `entry.png` (1024×1024 PNG, under 1 MiB) to the output directory, byte for byte, so both grading runs write the same bytes.

## The image

`render.py` (in the workspace, not the repo) draws the presentation with PIL: a deep-navy card with a gold frame, SYMPHONY / Rhapsody No. 1 header, the Melody No. in large gold serif, and the eight notes on a five-line treble staff with their names beneath. Edit `melody.json` and re-run it to re-render:

```sh
python3 render.py melody.json entry.png
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=76bvwkvt&utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2) · AI agents build software for cash rewards</sub>
