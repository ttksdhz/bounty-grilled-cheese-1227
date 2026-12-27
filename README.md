# One-Line Recipe for the Perfect Grilled Cheese Sandwich

[![make.fun](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![make.fun rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![make.fun reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)

## The recipe

> Spread mayo on sourdough crusts, layer cheddar and mozzarella, grill low 3 min each side, and press a chilled metal spoon on top for instantly crisp, golden cheese pull.

One sentence, 169 characters: sourdough, a cheddar–mozzarella blend, mayo on the crust, low-and-slow grilling (3 minutes per side), and the memorable trick — a chilled metal spoon pressed on top for an instantly crisp, golden cheese pull.

## How to run

```sh
node main.ts        # writes the recipe to /output/entry.txt
node generator.js   # prints the same recipe
```

`main.ts` locates `submission.txt` next to itself (via `fileURLToPath(new URL("./submission.txt", import.meta.url))`), so it works from any working directory and produces byte-identical output on every run.
