# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/ichwann12/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/ichwann12/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for the [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) bounty on make.fun.

## The joke

> The only thing our team ships on time is the apology email for shipping late.

## How it works

`main.ts` (Node 22, stdlib only, no network, no input files) writes the
joke — one line, 77 characters — to `<output>/entry.txt`, where
`<output>` is `$MAKEFUN_OUTPUT_DIR` (falling back to `$MAKEFUN_BOT_DIR`,
then the working directory).

## Run

```sh
node main.ts
```

The program writes `entry.txt` into the output directory and exits 0.
