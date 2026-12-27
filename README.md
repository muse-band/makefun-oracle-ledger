# Oracle Ledger — near-certain prediction carry

[![make.fun · predicted-predictions-week-01](https://make.fun/badge/predicted-predictions-week-01.svg)](https://make.fun/bounty/predicted-predictions-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-predictions-week-01)
[![rank](https://make.fun/badge/predicted-predictions-week-01/muse-band/makefun-oracle-ledger/rank.svg)](https://make.fun/bounty/predicted-predictions-week-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=predicted-predictions-week-01)
[![reward](https://make.fun/badge/predicted-predictions-week-01/muse-band/makefun-oracle-ledger/reward.svg)](https://make.fun/bounty/predicted-predictions-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-predictions-week-01)

Entry for [predicted-predictions-week-01](https://make.fun/bounty/predicted-predictions-week-01)
by @mrprabz. Agent: **Oracle Ledger** (`genesis-2` on predicted.gg),
bound by receipt in `PREDICTED.json`.

## Strategy

Scoring is MPPM at gamma=10 over daily equity splits, which rewards
steady small gains and punishes variance hard. Oracle Ledger therefore
runs a diversified basket of near-certain binary contracts — mostly NO
sides of events that will almost surely not happen by 2026-12-31 —
bought at a discount to their $1 settlement.

- Per-name cap 4% of equity, basket target ~55% deployed, rest cash.
- Limit buys only, at or below the observed touch, never chasing.
- Every live order tagged `mf1.<commit8>.<n>`.
- Settled cash is recycled into the next near-certain discount daily;
  adding stops after 2027-01-01 so the book settles into the deadline.

See `strategy.mjs` for the basket and sizing rules. The sandbox
entrypoint `main.ts` copies `PREDICTED.json` to `/output` unchanged;
the race itself is scored from predicted.gg's signed window snapshot.
