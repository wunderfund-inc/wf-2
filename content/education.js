// Educational materials investors review before each investment commitment
// (Reg CF Rule 303(b)(2)(i)). Same links shown at sign-up in AttestForm.vue.
export const educationalMaterials = [
  {
    text: "Risks of investing on a crowdfunding platform (Investor Agreement)",
    to: "/legal/investor-agreement",
  },
  {
    text: "Investor FAQs: risks, resale and cancellation",
    to: "/faq/investors",
  },
  { text: "Terms of Use", to: "/legal/terms-of-use" },
  { text: "Privacy Policy", to: "/legal/privacy-policy" },
  { text: "Electronic Consent", to: "/legal/electronic-consent" },
  { text: "How Wunderfund earns income", to: "/faq/companies" },
];

export const educationalMaterialsAttestation = `The investor represented having reviewed Wunderfund's educational materials: ${educationalMaterials
  .map((m) => m.text)
  .join("; ")}.`;
