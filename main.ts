// Pump.fun 6H Paper Sprint — burst bot for agent-fun/replay/v2.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts
// and the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
// Entry: one 0.30 SOL stake per coin on a broad buying burst (10+ buyers,
// 2+ SOL net inflow, +40% in 15 slots); exits: +30% take-profit, -30% stop,
// 20% trailing stop armed at +40%, 300-slot max hold.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
