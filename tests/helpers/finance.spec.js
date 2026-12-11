import { calculatePersonalLimit } from "@/helpers/finance";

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

    it("caps the limit at $124,000", () => {
      expect(calculatePersonalLimit(200000, 1240000)).toEqual(124000);
      expect(calculatePersonalLimit(9999999, 10000000)).toEqual(124000);
    });
  });
});
