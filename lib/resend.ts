import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);
export const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "info@dryshine-split.example";
