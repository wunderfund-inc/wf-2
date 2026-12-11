import { calculatePersonalLimit, usd } from "@/helpers/finance";
import { investmentLimitFaqs, investmentLimitTable } from "@/content/limits";

// Expected values per 17 CFR 227.100(a)(2) as amended by 87 FR 57398 (Sept. 20, 2022).
describe("testing finance functions", () => {
  describe("calculating spend limits", () => {
    it("uses the $2,500 floor when either value is under $124,000", () => {
      expect(calculatePersonalLimit(0, 0)).toEqual(2500);
      expect(calculatePersonalLimit(30000, 40000)).toEqual(2500);
    });

    it("uses 5% of the GREATER value when either is under $124,000", () => {
      // income $50k, net worth $80k -> 5% of $80k
      expect(calculatePersonalLimit(50000, 80000)).toEqual(4000);
      // income $40k, net worth $1M -> 5% of $1M (old lesser-of rule gave $2,200)
      expect(calculatePersonalLimit(40000, 1000000)).toEqual(50000);
      expect(calculatePersonalLimit(123999, 200000)).toEqual(10000);
    });

    it("uses 10% of the greater value when both are $124,000 or more", () => {
      expect(calculatePersonalLimit(124000, 124000)).toEqual(12400);
      expect(calculatePersonalLimit(150000, 900000)).toEqual(90000);
    });

    it("uses the $2,500 floor when income or net worth is missing", () => {
      expect(calculatePersonalLimit(undefined, undefined)).toEqual(2500);
      expect(calculatePersonalLimit(null, null)).toEqual(2500);
      expect(calculatePersonalLimit(undefined, 1000000)).toEqual(2500);
      expect(calculatePersonalLimit(1000000, null)).toEqual(2500);
      expect(calculatePersonalLimit("", "")).toEqual(2500);
      expect(calculatePersonalLimit(NaN, 50000)).toEqual(2500);
    });

    it("caps the limit at $124,000", () => {
      expect(calculatePersonalLimit(200000, 1240000)).toEqual(124000);
      expect(calculatePersonalLimit(9999999, 10000000)).toEqual(124000);
    });
  });

  it("formats whole dollars for display", () => {
    expect(usd(2500)).toBe("$2,500");
    expect(usd(124000)).toBe("$124,000");
  });

  it("limit FAQ text uses the current thresholds", () => {
    const text = JSON.stringify([investmentLimitTable, investmentLimitFaqs]);
    expect(text).toContain("$2,500");
    expect(text).toContain("$124,000");
    expect(text).toContain("Your limit is $4,000.");
    expect(text).toContain("Your limit is $20,000.");
    expect(text).not.toMatch(/\$2,200|\$107,000/);
  });
});
