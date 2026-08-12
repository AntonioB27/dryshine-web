import { describe, it, expect, vi, beforeEach } from "vitest";

const send = vi.fn();

vi.mock("@/lib/resend", () => ({
  getResendClient: vi.fn(() => ({ emails: { send } })),
  CONTACT_TO_EMAIL: "info@dryshine-split.example",
}));

import { getResendClient } from "@/lib/resend";
import { sendContactMessage, type ContactState } from "@/app/actions/sendContact";

const initialState: ContactState = { status: "idle", message: "" };

function buildFormData(overrides: Partial<{ name: string; contact: string; message: string }> = {}) {
  const data = { name: "Ana", contact: "091 123 4567", message: "Zanima me ponuda.", ...overrides };
  const formData = new FormData();
  formData.set("name", data.name);
  formData.set("contact", data.contact);
  formData.set("message", data.message);
  return formData;
}

describe("sendContactMessage", () => {
  beforeEach(() => {
    send.mockReset();
    vi.mocked(getResendClient).mockReset();
    vi.mocked(getResendClient).mockReturnValue({ emails: { send } } as unknown as ReturnType<
      typeof getResendClient
    >);
  });

  it("returns an error state without calling Resend when validation fails", async () => {
    const result = await sendContactMessage(initialState, buildFormData({ name: "" }));

    expect(result.status).toBe("error");
    expect(send).not.toHaveBeenCalled();
  });

  it("returns the Croatian fallback error when Resend resolves with an error (non-throwing failure mode)", async () => {
    send.mockResolvedValue({ data: null, error: { name: "validation_error", message: "Invalid `from` field" } });

    const result = await sendContactMessage(initialState, buildFormData());

    expect(result.status).toBe("error");
    expect(result.message).toContain("+385 91 730 7839");
  });

  it("returns success when Resend resolves without an error", async () => {
    send.mockResolvedValue({ data: { id: "abc123" }, error: null });

    const result = await sendContactMessage(initialState, buildFormData());

    expect(result.status).toBe("success");
  });

  it("returns the graceful fallback error (does not throw) when the Resend client can't be constructed (missing API key)", async () => {
    vi.mocked(getResendClient).mockReturnValue(null);

    const result = await sendContactMessage(initialState, buildFormData());

    expect(result.status).toBe("error");
    expect(result.message).toContain("+385 91 730 7839");
    expect(send).not.toHaveBeenCalled();
  });
});
