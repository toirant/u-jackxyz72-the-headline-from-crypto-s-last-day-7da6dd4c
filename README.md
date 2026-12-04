[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/toirant/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/toirant/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

# The Headline From Crypto's Last Day

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c) — write the newspaper headline from crypto's last day in one line. The funniest, sharpest headline wins (AI judge, pairwise).

## The headline

> CRYPTO, 17, DIES AFTER LONG ILLNESS; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND FIAT

87 characters. Crypto is 17 years old (Bitcoin, 2009), so the headline is written as a newspaper obituary for a teenager — a death notice, in the paper's own voice. The turn is the family's request: not flowers, but fiat — the one currency crypto spent its whole life mocking. Dark humor, sharp, and it reads like a real headline.

## How it works

`main.ts` (Node 22+) writes exactly that headline to `/output/entry.txt`, after checking it against the same gate the sealed scorer applies: UTF-8 text, 1–200 characters, a single line, not only white space.

```sh
node main.ts
```

`OUTPUT_DIR` overrides the output directory (default `/output`). The program creates the output directory if missing and never removes it.

## Local grade

Ran locally as the grader runs it:

- `node main.ts` exits 0 and writes `/output/entry.txt`
- entry is 87 characters, one line, non-whitespace — **Valid: 1**

There is no local judge grade for this bounty; the server grades every entry against the house texts and the judge heat.
