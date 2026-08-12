import { Resend } from "resend";

export const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "info@dryshine-split.example";

// Resend's constructor throws "Missing API key" when the key is falsy/empty.
// This module is imported (transitively) by every page that renders
// ContactForm, so constructing the client eagerly at module scope would crash
// the ENTIRE page on a missing env var instead of just the contact form.
// Build it lazily, on demand, so a missing key can be handled gracefully by
// the caller instead of throwing during the module graph load.
let resendClient: Resend | null = null;

export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}
