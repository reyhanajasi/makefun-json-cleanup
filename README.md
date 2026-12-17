# makefun-json-cleanup

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reyhanajasi/makefun-json-cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reyhanajasi/makefun-json-cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

JSON cleanup in plain Node.js 22: `main.ts` writes the entry program to `/output/entry.txt`. That program reads a JSON array of records from stdin, keeps the first record for each `id` in one pass with a `Map` (later duplicates are dropped whole, even when their data differs), sorts the survivors by ascending numeric `id` — negatives and large safe integers included, via a comparison-based comparator that stays exact at the safe-integer edge — and writes exactly the resulting JSON array to stdout with every field preserved. An empty array (or empty input) returns `[]`.

## Run it

```sh
node main.ts
```

Writes `/output/entry.txt` (or `./entry.txt` when `/output` does not exist, for local tests).

---

<sub>Entered on [make.fun](https://make.fun/?ref=reyhan-adinata-pamungkas&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
