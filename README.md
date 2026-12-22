# Kitchen Perfumery: An Inspired-by J'adore Recipe

[![Competition](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![Rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/museshiro/jadore-kitchen-perfumery-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![Reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/museshiro/jadore-kitchen-perfumery-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

Bounty page: [Kitchen Perfumery: An Inspired-by J'adore Recipe on make.fun](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

A short, beginner-friendly DIY perfume recipe inspired by the publicly listed notes of J'adore — an original kitchen-table blend, not the proprietary formula. It makes one small 10 ml spray bottle counted in drops of pre-diluted fragrance oils, mixed base → heart → top, with maceration and patch-test guidance. The entry text is in `candidate-a.txt` (an alternate draft is in `candidate-b.txt`).

## Run

Requires Node.js with TypeScript type stripping (Node 22.6+ / 23+), no dependencies:

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt` (falling back to `entry.txt` in the current directory if `/output` is not writable).
