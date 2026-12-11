export const LIMIT_FLOOR = 2500;
export const LIMIT_THRESHOLD = 124000;

/** Whole-dollar USD for display, e.g. 2500 -> "$2,500" */
export const usd = (n) => `$${n.toLocaleString("en-US")}`;

/**
 * Non-accredited investor's 12-month Reg CF investment limit.
 *
 * Source: 17 CFR 227.100(a)(2), Regulation Crowdfunding Rule 100(a)(2);
 * greater-of basis per 86 FR 3590 (Jan. 14, 2021, effective Mar. 15, 2021);
 * dollar thresholds per 87 FR 57398 (Sept. 20, 2022).
 * https://www.ecfr.gov/current/title-17/chapter-II/part-227/subpart-A/section-227.100
 *
 * (i)  If either annual income or net worth is under $124,000: the greater of
 *      $2,500 or 5% of the greater of annual income or net worth.
 * (ii) If both are $124,000 or more: 10% of the greater of annual income or
 *      net worth, not to exceed $124,000.
 *
 * The SEC adjusts these thresholds for inflation at least every 5 years
 * (Securities Act 4A(h)); last adjusted 2022, so the next is due by 2027.
 *
 * Platform policy (stricter than the rule): if annual income or net worth is
 * missing or not a number, the limit is the $2,500 floor.
 *
 * @param {number} ai - Annual Income
 * @param {number} nw - Net Worth
 * @returns number
 */
export function calculatePersonalLimit(ai, nw) {
  // Platform policy: missing income or net worth gets the floor, never "no limit".
  if (!Number.isFinite(ai) || !Number.isFinite(nw)) return LIMIT_FLOOR;

  const greater = Math.max(ai, nw);

  if (Math.min(ai, nw) < LIMIT_THRESHOLD) {
    return Math.max(LIMIT_FLOOR, greater * 0.05);
  }

  return Math.min(LIMIT_THRESHOLD, greater * 0.1);
}
