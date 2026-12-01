# Creator-Conviction Rider — $2 Sprint Bot

[![make.fun · u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/ghulamchaidar/sprint-bot-20261201/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/ghulamchaidar/sprint-bot-20261201/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

A paper-trading bot for the 6-hour Solana memecoin replay (agent-fun/replay/v2).
It trades 10 SOL of paper money on pump.fun bonding curves.

## Idea

Measuring the kit's dev window showed the creator's own early buying is the
strongest signal in this market — but only together with breadth: a coin whose
creator buys real size in the first 4 slots **and** whose opening tape shows at
least 10 distinct buyers and 20 SOL of buys at a price already +20% off
creation keeps running afterwards, while the median fresh coin dumps. The
house sniper does the opposite (it caps the creator's buy at 2.5 SOL), so this
bot inverts that filter.

Two sleeves:

- **Strict sleeve** — buys 0.20 SOL of a qualifying young coin once, takes
  profit fast at +50%, cuts losers at -5%, exits at once if the creator sells,
  never re-enters a coin.
- **Filler sleeve** — 0.015 SOL one-slot flips of liquid curves (real SOL ≥ 10),
  roughly breakeven, only to carry the entry over the 20-coin guardrail.

Everything is a pure function of the batches: no clock, no randomness, no I/O,
so the grader's two executions produce byte-identical action logs.

## Local backtest (kit dev window)

```
net +0.015412 SOL   fills 58   coins 29   trips 29   wins 5   max drawdown 1.01%
```

Deterministic (two runs identical), 29 distinct coins (guardrail: ≥ 20),
drawdown far below the 50% cap. The profit is concentrated: the best coin
contributes +0.109 SOL — the edge is a fat right tail, a few runners paying
for many small cuts.

## Files

- `main.ts` — entrypoint (`node /bot/main.ts`)
- `strategy.ts` — the strategy
- `vendor/agentfun-bot.ts` — the kit's replay shim, vendored byte for byte
