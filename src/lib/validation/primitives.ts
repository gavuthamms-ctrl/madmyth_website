import { z } from "zod";

export const uuidSchema = z.string().uuid("Must be a valid UUID");

export const paiseSchema = z
  .number()
  .int("Amount must be an integer in paise")
  .nonnegative("Amount cannot be negative")
  .max(Number.MAX_SAFE_INTEGER, "Amount exceeds safe integer bounds");

export const currencySchema = z.literal("INR");

export const indianPhoneSchema = z
  .string()
  .trim()
  .transform((val) => val.replace(/[\s-]/g, ""))
  .refine((val) => /^(\+91|91)?[6-9]\d{9}$/.test(val), {
    message: "Enter a valid 10-digit Indian mobile number",
  });

export const indianPincodeSchema = z
  .string()
  .trim()
  .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit Indian PIN code");

export const upiVpaSchema = z
  .string()
  .trim()
  .regex(/^[a-zA-Z0-9._-]{2,64}@[a-zA-Z]{2,32}$/, "Enter a valid UPI VPA");
