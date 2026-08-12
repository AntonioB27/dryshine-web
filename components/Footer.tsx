import ContactForm from "@/components/ContactForm";

export default function Footer() {
  return (
    <section id="kontakt" className="py-24 px-6 text-center border-t border-primary/10">
      <h2 className="font-heading text-3xl md:text-4xl text-heading">Kontakt</h2>
      <p className="mt-2 text-body">Split i okolica — radnim danom i vikendom, po dogovoru.</p>
      <ContactForm />
      <div className="mt-10 text-sm text-body/70 space-y-1">
        <p>+385 91 730 7839</p>
        <p>Instagram: @dryshine.split</p>
      </div>
    </section>
  );
}
