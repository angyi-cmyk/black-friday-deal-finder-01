# Friday Finds — Black Friday 2026 Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/angyi-cmyk/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/angyi-cmyk/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: 33 real deals at Amazon, Best Buy, Walmart and Target, each with the store, the sale price, the usual price, the discount, a store link, and the time the price was checked — plus an honest verdict on whether each one is really a bargain (NEW LOW / STRONG PRICE / ROUTINE SALE).

Every price was read in a deals source that names the store on Nov 27, 2026 (6:30 PM ET), and each deal names its source. Search and filter by category, store and discount; every deal opens its own page. The site is plain static files in `app/` — no build step, no network requests — and runs on desktop and on a phone.

Run it locally:

```sh
node serve.ts
# open http://localhost:8080
```

Hand it in (as the kit's `main.ts` does):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's “Build the best real Black Friday deal finder” bounty, $250 in USDC.
