[![make.fun](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![rank](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/Krwanz/u-alfasurya91-the-one-liner-groan-off-5a1febd5/rank.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![reward](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/Krwanz/u-alfasurya91-the-one-liner-groan-off-5a1febd5/reward.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)

# The One-Liner Groan-Off

A make.fun entry for the [The One-Liner Groan-Off bounty](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5): one original one-line dad joke, judged head-to-head by a judge model.

## The joke

> My son asked why the Wi-Fi is down. I said, 'Because I'm the router of all our problems.'

89 characters, one line.

## How it works

`main.ts` (Node 22) writes the joke to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` on the grader) and self-checks the gate first: 1–140
characters, not only white space, a single line.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
