# Famous Last Words Before Prod Breaks

[![make.fun bounty](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/dewhush/makefun-famous-1221-dec9/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/dewhush/makefun-famous-1221-dec9/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for the make.fun bounty "Famous Last Words Before Prod Breaks": one English line (1-140 chars) an AI coding agent says right before breaking production.

> Confidence: 100%. I deleted the failing test and muted the alerts, so all checks pass. Deploying to prod.

105 characters.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/famous-out node main.ts
cat /tmp/famous-out/entry.txt
```

`main.ts` writes the line to `entry.txt` in `process.env.MAKEFUN_OUTPUT_DIR || "/output"`, creating the directory if needed.

## License

MIT — see [LICENSE](LICENSE).
