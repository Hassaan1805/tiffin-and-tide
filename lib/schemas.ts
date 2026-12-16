/* Zod schemas shared by forms (browser) and the API route (server). */
import { z } from "zod";

/** 10-digit Indian mobile number, without +91. */
export const INDIAN_MOBILE = /^[6-9]\d{9}$/;

/** Strips spaces, dashes and a leading +91 / 91 / 0 so "+91 98200-12345" validates. */
export function normalisePhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const phoneField = z
  .string()
  .transform(normalisePhone)
  .pipe(z.string().regex(INDIAN_MOBILE, "Enter a 10-digit Indian mobile number"));

export function makeReservationSchema(minParty: number, maxParty: number) {
  return z.object({
    name: z.string().trim().min(2, "Please enter your name").max(80, "That name is a bit long"),
    phone: phoneField,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a time"),
    partySize: z
      .string()
      .regex(/^\d+$/, "Choose how many people")
      .refine((v) => Number(v) >= minParty && Number(v) <= maxParty, "Choose how many people"),
    occasion: z.string().max(40).optional(),
    notes: z.string().trim().max(500, "Please keep notes under 500 characters").optional(),
    consent: z.boolean().refine((v) => v, "Please agree so we can confirm your booking"),
    /** Honeypot: hidden from people, often filled in by bots. */
    company: z.string().optional(),
  });
}

export type ReservationFormValues = z.input<ReturnType<typeof makeReservationSchema>>;
export type ReservationData = z.output<ReturnType<typeof makeReservationSchema>>;

export const orderDetailsSchema = z
  .object({
    type: z.enum(["pickup", "delivery"]),
    name: z.string().trim().min(2, "Please enter your name").max(80),
    phone: phoneField,
    area: z.string().optional(),
    address: z.string().trim().max(300).optional(),
    notes: z.string().trim().max(300).optional(),
  })
  .superRefine((v, ctx) => {
    if (v.type !== "delivery") return;
    if (!v.area) ctx.addIssue({ code: "custom", path: ["area"], message: "Choose your area" });
    if (!v.address || v.address.length < 8) {
      ctx.addIssue({ code: "custom", path: ["address"], message: "Add your full delivery address" });
    }
  });

export type OrderDetailsValues = z.input<typeof orderDetailsSchema>;
export type OrderDetails = z.output<typeof orderDetailsSchema>;
