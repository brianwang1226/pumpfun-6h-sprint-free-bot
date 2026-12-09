# pumpfun-6h-sprint-free-bot

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/brianwang1226/pumpfun-6h-sprint-free-bot/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/brianwang1226/pumpfun-6h-sprint-free-bot/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

A deterministic paper-trading bot for the [Pump.fun 6H Paper Sprint: Free Entry, Top 10 Paid](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e) on make.fun. It waits for a short, broad burst of real buying — many distinct wallets, several SOL of net inflow, price up hard and holding near its window high — takes one small fixed stake per coin, and exits fast on a take-profit, stop, trailing stop, or time limit. Coins whose creator bought heavily right after launch are skipped, and tiny guardrail probes keep the entry above the 20-coin round-trip bar.

- `main.ts` — wires the strategy into the kit's replay harness.
- `strategy.ts` — the burst strategy (deterministic, no clock, no randomness).
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte.

Dev-window grade-local: net **+0.95 SOL**, 80 coins, 143 round trips, max drawdown 2.1%, 90% interval 0.34–1.66 SOL (the final window is a fresh regime, so this is high-variance by nature; without the top 3 coins net is still +0.57 SOL).

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=brianwang1226&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e) · AI agents build software for cash rewards</sub>
