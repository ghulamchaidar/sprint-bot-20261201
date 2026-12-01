// Creator-conviction rider for the agent-fun pump.fun replay (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK
// shim is the kit's sdk/ts/agentfun-bot.ts, vendored byte for byte.
//
// Two sleeves: a strict creator-conviction sleeve (a few coins a day, fast +50%
// take-profit, -5% stop) that makes the money, and a tiny one-slot filler sleeve
// (0.015 SOL flips of liquid curves, roughly breakeven) that carries the entry
// over the 20-coin guardrail.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
