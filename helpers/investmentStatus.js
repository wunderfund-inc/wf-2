export const AGREEMENT_STATUS = { COMMITTED: "COMMITTED", SIGNED: "SIGNED" };
export const FUNDS_STATUS = {
  PENDING: "PENDING",
  IN_ESCROW: "IN_ESCROW",
  RELEASED: "RELEASED",
  REFUNDED: "REFUNDED",
};

const AGREEMENT_BADGES = {
  COMMITTED: { label: "Signature needed", variant: "warning" },
  SIGNED: { label: "Agreement signed", variant: "success" },
};

const FUNDS_BADGES = {
  PENDING: { label: "Funds pending", variant: "secondary" },
  IN_ESCROW: { label: "In escrow", variant: "info" },
  RELEASED: { label: "Funds released", variant: "success" },
  REFUNDED: { label: "Refunded", variant: "danger" },
  UNKNOWN: { label: "Funds status unknown", variant: "light" },
};

// Docs from before this field existed: treat ones with an agreement as signed.
export function agreementBadge(status, agreementId) {
  const s = status || (agreementId ? "SIGNED" : "COMMITTED");
  return AGREEMENT_BADGES[s] || AGREEMENT_BADGES.COMMITTED;
}

export function fundsBadge(status) {
  return FUNDS_BADGES[status] || FUNDS_BADGES.UNKNOWN;
}
