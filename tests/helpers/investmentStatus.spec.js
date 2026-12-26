import { agreementBadge, fundsBadge } from "@/helpers/investmentStatus";

describe("investmentStatus", () => {
  it("uses the stored agreement status", () => {
    expect(agreementBadge("COMMITTED", "abc").label).toBe("Signature needed");
    expect(agreementBadge("SIGNED", null).label).toBe("Agreement signed");
  });
  it("falls back on agreement id for legacy docs", () => {
    expect(agreementBadge(undefined, "abc").label).toBe("Agreement signed");
    expect(agreementBadge(undefined, null).label).toBe("Signature needed");
  });
  it("maps funds status, unknown for missing", () => {
    expect(fundsBadge("IN_ESCROW").label).toBe("In escrow");
    expect(fundsBadge(undefined).label).toBe("Funds status unknown");
  });
});
