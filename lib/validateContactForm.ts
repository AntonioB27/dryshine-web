export type ContactFormData = { name: string; contact: string; message: string };
export type ContactFormValidation = { valid: boolean; errors: Record<string, string> };

export function validateContactForm(data: ContactFormData): ContactFormValidation {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) errors.name = "Ime je obavezno.";
  if (!data.contact.trim()) errors.contact = "Email ili telefon je obavezan.";
  if (!data.message.trim()) errors.message = "Poruka je obavezna.";

  return { valid: Object.keys(errors).length === 0, errors };
}
