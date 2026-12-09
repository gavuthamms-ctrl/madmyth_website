import { describe, expect, it } from "vitest";
import {
  CURRENCY_CODE,
  addPaise,
  assertNonNegativePaise,
  assertPaise,
  formatINR,
  multiplyPaise,
  paiseToRupeesString,
  rupeesToPaise,
  splitAdvanceBalance,
  subtractPaise,
} from "@/lib/money";

describe("money utilities (INR, integer paise)", () => {
  it("fixes the market currency code to INR", () => {
    expect(CURRENCY_CODE).toBe("INR");
  });

  it("performs exact integer paise arithmetic without floating-point drift", () => {
    expect(addPaise(100, 200, 350)).toBe(650);
    expect(subtractPaise(1000, 250)).toBe(750);
    expect(multiplyPaise(49900, 3)).toBe(149700);
    expect(paiseToRupeesString(149700)).toBe("1497.00");
    expect(paiseToRupeesString(-505)).toBe("-5.05");
  });

  it("rejects floating-point numbers, NaN, Infinity, and negative non-negative assertions", () => {
    expect(() => assertPaise(10.5)).toThrow(RangeError);
    expect(() => assertPaise(Number.NaN)).toThrow(RangeError);
    expect(() => assertPaise(Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => assertNonNegativePaise(-1)).toThrow(RangeError);
    expect(() => multiplyPaise(1000, 1.5)).toThrow(RangeError);
    expect(() => multiplyPaise(1000, -2)).toThrow(RangeError);
  });

  it("converts rupee strings and numbers into exact integer paise", () => {
    expect(rupeesToPaise("19.99")).toBe(1999);
    expect(rupeesToPaise("2500")).toBe(250000);
    expect(rupeesToPaise("0.1")).toBe(10);
    expect(rupeesToPaise("-12.50")).toBe(-1250);
    expect(rupeesToPaise(499.95)).toBe(49995);
    expect(() => rupeesToPaise("12.345")).toThrow(RangeError);
    expect(() => rupeesToPaise("abc")).toThrow(RangeError);
  });

  it("formats Indian numbering system INR strings cleanly", () => {
    expect(formatINR(12500000)).toBe("₹1,25,000.00");
    expect(formatINR(12500000, { showPaise: false })).toBe("₹1,25,000");
    expect(formatINR(12500050, { showPaise: false })).toBe("₹1,25,000.50");
    expect(formatINR(0)).toBe("₹0.00");
  });

  it("splits advance and balance payments without losing a single paisa", () => {
    const split = splitAdvanceBalance(99999, 50);
    expect(split.advancePaise).toBe(50000);
    expect(split.balancePaise).toBe(49999);
    expect(split.advancePaise + split.balancePaise).toBe(99999);

    expect(splitAdvanceBalance(100000, 100)).toEqual({
      advancePaise: 100000,
      balancePaise: 0,
    });
    expect(() => splitAdvanceBalance(100000, 0)).toThrow(RangeError);
    expect(() => splitAdvanceBalance(100000, 101)).toThrow(RangeError);
  });
});
