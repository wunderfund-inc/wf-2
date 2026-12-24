/**
 * @jest-environment jsdom
 */
import { mount } from "@vue/test-utils";
import VueNumeric from "vue-numeric";
import { validateOtherInvestments } from "@/helpers/form";

// InvestmentForm's "Reg CF investments in the past 12 months" field must start
// unanswered (FINRA #342): the investor has to type a number, even if it's 0.
const props = { precision: 2, min: 0, currency: "$", separator: "," };
const mountWith = (value) => {
  jest.useFakeTimers();
  const wrapper = mount(VueNumeric, { propsData: { ...props, value } });
  jest.runAllTimers();
  return wrapper;
};

describe("other investments initial value", () => {
  it("'' stays unanswered: nothing emitted, validation fails", () => {
    expect(mountWith("").emitted().input).toBeUndefined();
    expect(validateOtherInvestments("").valid).toBe(false);
  });

  it("null would auto-answer 0, which passes validation", () => {
    jest.spyOn(console, "error").mockImplementation(() => {}); // the Vue prop warning
    expect(mountWith(null).emitted().input[0]).toEqual([0]);
    expect(validateOtherInvestments(0).valid).toBe(true);
  });
});
