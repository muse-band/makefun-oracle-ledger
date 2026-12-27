// Oracle Ledger — near-certain favourite carry for predicted-predictions-week-01.
//
// Scoring is MPPM at gamma=10 over daily equity splits: steady small gains
// beat variance, and one ruinous day is punished far beyond its size.
// So the book is a diversified basket of near-certain binary contracts
// (mostly NO sides of events that will almost surely not happen by
// 2026-12-31), bought at a discount to their $1 settlement, each sized
// small enough that a single surprise flip costs only a few percent.
//
// Rules the live driver enforces:
// - Only contracts priced 0.85..0.99 (favourite side), resolving inside
//   or near the race window, from the curated list below.
// - Per-name cap 4% of equity per order, basket target ~55% deployed,
//   rest stays cash so daily splits never swing on one name.
// - Limit buys only, at or below the observed touch; never chase above
//   the cap price. Every order tagged mf1.<commit8>.<n>.
// - At least 10 fills; top up the basket daily as contracts resolve,
//   recycling settled cash into the next near-certain discount.
// - Stop adding after 2027-01-01; let the book settle into the deadline.

export const BASKET = [
  // symbol, cap price, thesis
  ["WILL_JESUS_CHRIST_RETURN_BEFORE_2027_NO.POLYMARKET", 0.99, "near-certain NO, resolves Dec 31"],
  ["TRUMP_OUT_AS_PRESIDENT_BEFORE_2027_NO.POLYMARKET", 0.99, "near-certain NO"],
  ["PUTIN_OUT_BEFORE_2027_346_NO.POLYMARKET", 0.99, "near-certain NO"],
  ["XI_JINPING_OUT_BEFORE_2027_NO.POLYMARKET", 0.99, "near-certain NO"],
  ["WILL_THE_IRANIAN_REGIME_FALL_BY_THE_END_OF_2026_NO.POLYMARKET", 0.99, "near-certain NO"],
  ["WILL_THE_US_INVADE_IRAN_BEFORE_2027_NO.POLYMARKET", 0.99, "near-certain NO"],
  ["CLARITY_ACT_SIGNED_INTO_LAW_IN_2026_NO.POLYMARKET", 0.99, "legislation will not pass in days"],
  ["CUBAN_REGIME_FALLS_IN_2026_NO.POLYMARKET", 0.979, "near-certain NO"],
  ["WILL_BITCOIN_DIP_TO_35000_BY_DECEMBER_31_E4B4F639_NO.POLYMARKET", 0.98, "deep dip unlikely in days"],
  ["ISRAEL_X_IRAN_CEASEFIRE_CONTINUES_THROUG_839407D2_YES.POLYMARKET", 0.98, "ceasefire holds through Dec 28"],
  ["WILL_ASTON_VILLA_WIN_THE_2026_27_ENGLISH_D9130F6C_NO.POLYMARKET", 0.97, "long-shot title, NO carry"],
  ["WILL_MIKE_JOHNSON_WIN_THE_2028_REPUBLICAN_FFA5D00E_NO.POLYMARKET", 0.96, "long-shot nomination, NO carry"],
  ["WILL_NICOLS_MADURO_BE_THE_LEADER_OF_VENE_B71919E5_YES.POLYMARKET", 0.95, "incumbent stays through year end"],
  ["WILL_THE_FED_DECREASE_INTEREST_RATES_BY_2_23A2493F_NO.POLYMARKET", 0.95, "no cut expected in January"],
  ["ISRAEL_X_IRAN_CEASEFIRE_CONTINUES_THROUG_4D0D0E11_YES.POLYMARKET", 0.94, "ceasefire holds through Dec 31"],
  ["WILL_AVENGERS_DOOMSDAY_BE_THE_TOP_GROSSIN_B4292221_NO.POLYMARKET", 0.93, "NO carry"],
];

export const PER_NAME_FRACTION = 0.04;
export const MAX_DEPLOYED_FRACTION = 0.6;
export const MIN_PRICE = 0.85;
export const MAX_PRICE = 0.99;

export function orderPlan(equity, heldSymbols) {
  const plan = [];
  let deployed = 0;
  for (const [symbol, cap] of BASKET) {
    if (heldSymbols.has(symbol)) continue;
    if (cap < MIN_PRICE || cap > MAX_PRICE) continue;
    const notional = Math.floor(equity * PER_NAME_FRACTION);
    if (deployed + notional > equity * MAX_DEPLOYED_FRACTION) break;
    plan.push({ symbol, limit_price: cap, notional });
    deployed += notional;
  }
  return plan;
}
