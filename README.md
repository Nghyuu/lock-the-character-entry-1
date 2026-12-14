# Lock the Character, Lock the Look — Pip Lock

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Nghyuu/lock-the-character-entry-1/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Nghyuu/lock-the-character-entry-1/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A dense, reusable AI-video formula (999 characters) that locks an original animated character — Pip — across every shot: identity anchor and reference sheet, fixed seed and reference weights, a slot-based shot template with negative prompt, one cloned voice with lip-sync and mix levels, and a concrete upscale/interpolate/export finish, ending in a drift check with a regeneration rule.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ltc-out node main.ts
cat /tmp/ltc-out/entry.txt
```

`main.ts` uses only the Node standard library, requires `MAKEFUN_OUTPUT_DIR`, and writes the formula to `entry.txt` inside it.
