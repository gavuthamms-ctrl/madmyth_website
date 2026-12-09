/**
 * MADMYTH Monetary Utilities (India Only — INR, Integer Paise)
 *
 * All monetary amounts in DB, APIs, and business logic are stored and computed
 * as exact integer paise (1 INR = 100 paise). Floating-point arithmetic on
 * currency values is strictly prohibited.
 */

export const CURRENCY_CODE = "INR" as const;
export type CurrencyCode = typeof CURRENCY_CODE;

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const INR_WHOLE_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function assertPaise(value: number, label = "amount"): number {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${label} must be a safe integer in paise, received: ${String(value)}`);
  }
  return value;
}

export function assertNonNegativePaise(value: number, label = "amount"): number {
  assertPaise(value, label);
  if (value < 0) {
    throw new RangeError(`${label} must be non-negative paise, received: ${String(value)}`);
  }
  return value;
}

export function addPaise(...amounts: number[]): number {
  let total = 0;
  for (const amount of amounts) {
    assertPaise(amount, "addend");
    total += amount;
    assertPaise(total, "sum");
  }
  return total;
}

export function subtractPaise(minuend: number, subtrahend: number): number {
  assertPaise(minuend, "minuend");
  assertPaise(subtrahend, "subtrahend");
  const diff = minuend - subtrahend;
  return assertPaise(diff, "difference");
}

export function multiplyPaise(unitPaise: number, quantity: number): number {
  assertNonNegativePaise(unitPaise, "unitPaise");
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new RangeError(`quantity must be a non-negative integer, received: ${String(quantity)}`);
  }
  const product = unitPaise * quantity;
  return assertNonNegativePaise(product, "lineTotal");
}

export function rupeesToPaise(rupeesInput: string | number): number {
  const raw = typeof rupeesInput === "number" ? rupeesInput.toFixed(2) : rupeesInput.trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(raw)) {
    throw new RangeError(`Invalid INR rupee amount: "${raw}"`);
  }

  const isNegative = raw.startsWith("-");
  const unsigned = isNegative ? raw.slice(1) : raw;
  const [wholePart = "0", fracPart = ""] = unsigned.split(".");
  const paddedFrac = fracPart.padEnd(2, "0");
  const paise = Number(wholePart) * 100 + Number(paddedFrac);
  const signed = isNegative ? -paise : paise;

  return assertPaise(signed, "rupeesToPaise");
}

export function paiseToRupeesString(paise: number): string {
  assertPaise(paise, "paise");
  const sign = paise < 0 ? "-" : "";
  const abs = Math.abs(paise);
  const whole = Math.floor(abs / 100);
  const rem = String(abs % 100).padStart(2, "0");
  return `${sign}${whole}.${rem}`;
}

export function splitAdvanceBalance(
  totalPaise: number,
  advancePercent: number,
): { advancePaise: number; balancePaise: number } {
  assertNonNegativePaise(totalPaise, "totalPaise");
  if (!Number.isSafeInteger(advancePercent) || advancePercent < 1 || advancePercent > 100) {
    throw new RangeError(
      `advancePercent must be an integer between 1 and 100, received: ${String(advancePercent)}`,
    );
  }
  const advancePaise = Math.floor((totalPaise * advancePercent + 50) / 100);
  const balancePaise = totalPaise - advancePaise;
  return { advancePaise, balancePaise };
}

export function formatINR(
  paise: number,
  options: { showPaise?: boolean } = { showPaise: true },
): string {
  assertPaise(paise, "paise");
  const showPaise = options.showPaise ?? true;
  if (!showPaise && paise % 100 === 0) {
    return INR_WHOLE_FORMATTER.format(paise / 100);
  }
  return INR_FORMATTER.format(paise / 100);
}
