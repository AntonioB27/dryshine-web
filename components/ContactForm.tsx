"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContactMessage, type ContactState } from "@/app/actions/sendContact";

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the fields after a successful submit so the (still-populated) form
  // sitting under the success message doesn't invite an accidental duplicate
  // submit.
  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="mt-8 grid gap-4 max-w-md mx-auto text-left">
      <input
        name="name"
        placeholder="Ime i prezime"
        required
        className="bg-transparent border border-primary/30 rounded px-4 py-2 focus:outline-none focus:border-primary"
      />
      <input
        name="contact"
        placeholder="Email ili telefon"
        required
        className="bg-transparent border border-primary/30 rounded px-4 py-2 focus:outline-none focus:border-primary"
      />
      <textarea
        name="message"
        placeholder="Opišite što je potrebno očistiti..."
        required
        rows={4}
        className="bg-transparent border border-primary/30 rounded px-4 py-2 focus:outline-none focus:border-primary"
      />
      <button
        type="submit"
        disabled={pending}
        className="px-6 py-3 rounded-full bg-primary text-background font-heading tracking-wide disabled:opacity-50
          hover:shadow-[0_0_20px_theme(colors.primary)] transition-shadow"
      >
        {pending ? "Šaljem..." : "Pošalji upit"}
      </button>
      {state.status !== "idle" && (
        <p className={state.status === "success" ? "text-primary text-sm" : "text-red-400 text-sm"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
