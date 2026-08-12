"use server";

import { getResendClient, CONTACT_TO_EMAIL } from "@/lib/resend";
import { validateContactForm } from "@/lib/validateContactForm";

export type ContactState = { status: "idle" | "success" | "error"; message: string };

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const data = {
    name: String(formData.get("name") ?? ""),
    contact: String(formData.get("contact") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const { valid, errors } = validateContactForm(data);
  if (!valid) {
    return { status: "error", message: Object.values(errors).join(" ") };
  }

  const resend = getResendClient();
  if (!resend) {
    return {
      status: "error",
      message: "Nešto je pošlo po zlu. Pokušajte ponovno ili nas nazovite izravno na +385 91 730 7839.",
    };
  }

  try {
    const { error } = await resend.emails.send({
      from: "DryShine web <upiti@dryshine-split.example>",
      to: CONTACT_TO_EMAIL,
      subject: `Novi upit od ${data.name}`,
      text: `Ime: ${data.name}\nKontakt: ${data.contact}\n\nPoruka:\n${data.message}`,
    });
    // The Resend SDK does not throw on API-level failures (e.g. invalid API
    // key) — it resolves with an `error` field instead, so it must be
    // checked explicitly or send failures would be silently reported as
    // success.
    if (error) throw error;
    return { status: "success", message: "Hvala! Vaš upit je poslan, javit ćemo se uskoro." };
  } catch {
    return {
      status: "error",
      message: "Nešto je pošlo po zlu. Pokušajte ponovno ili nas nazovite izravno na +385 91 730 7839.",
    };
  }
}
