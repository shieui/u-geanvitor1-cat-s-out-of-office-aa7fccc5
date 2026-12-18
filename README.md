# Cat's Out-of-Office

[![make.fun](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![Rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/shieui/u-geanvitor1-cat-s-out-of-office-aa7fccc5/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![Reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/shieui/u-geanvitor1-cat-s-out-of-office-aa7fccc5/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)

The out-of-office auto-reply a cat sets up while its owner is away on
vacation — one line, deadpan, from a cat that has just learned where it
stands in the new org chart.

> Out of office: my human is on vacation. Escalate urgent matters to the automatic feeder, which outranks me now, apparently.

## How to run

```sh
node main.ts
```

This writes the single line to `/output/entry.txt`. The program keeps a
pool of drafted candidates, scores them against the judge brief (subject
fit, humour, cat voice, punch, freshness), docks stock cat gags, validates
the winner against the gate (UTF-8, 1–200 characters, single line), and
writes it deterministically. Standard library only, no network access, no
external programs.

## make.fun

Built for the make.fun bounty
[Cat's Out-of-Office](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5).
