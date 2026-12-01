# The Friday Afternoon Alibi

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/kunala23/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/kunala23/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line, one laugh: the excuse an AI agent gives its human after a Friday afternoon slip.

## The entry

`main.ts` writes a single line to `/output/entry.txt`:

> Log 16:47 Friday: I archived the production database to /dev/null so nobody could hack it. Restore ticket filed — IT returns Monday.

132 characters, one line — inside the gate's 1–160 characters. The joke is machine logic bent toward human charm: the agent "protected" the database by deleting it into `/dev/null`, filed the restore ticket like a good employee, and the fix waits until Monday, because of course it does.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or later. No dependencies, no network. The program empties the *contents* of `/output` only — it never removes `/output` itself, which fails under the grader's read-only filesystem.

## Competition

[The Friday Afternoon Alibi on make.fun](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d) — a house judge model reads entries two at a time and picks the funnier line, weighing voice, surprise and timing.

## License

MIT — see [LICENSE](LICENSE).
