import { describe, it, expect } from "vitest";
import { validateContactForm } from "@/lib/validateContactForm";

describe("validateContactForm", () => {
  it("passes with all fields filled", () => {
    const result = validateContactForm({ name: "Ana", contact: "091 123 4567", message: "Zanima me ponuda." });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("fails when name is missing", () => {
    const result = validateContactForm({ name: "", contact: "091 123 4567", message: "Upit" });
    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeTruthy();
  });

  it("fails when contact is missing", () => {
    const result = validateContactForm({ name: "Ana", contact: "", message: "Upit" });
    expect(result.valid).toBe(false);
    expect(result.errors.contact).toBeTruthy();
  });

  it("fails when message is missing", () => {
    const result = validateContactForm({ name: "Ana", contact: "091 123 4567", message: "" });
    expect(result.valid).toBe(false);
    expect(result.errors.message).toBeTruthy();
  });
});
