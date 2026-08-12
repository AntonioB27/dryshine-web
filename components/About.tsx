import ScrollReveal from "@/components/ScrollReveal";

const POINTS = [
  { title: "Profesionalna oprema", desc: "Puzzi i paročistači industrijske klase za stvarno dubinsko čišćenje." },
  { title: "Garancija kvalitete", desc: "Ne napuštamo posao dok rezultat nije vidljiv i opipljiv." },
  { title: "Brzo i pouzdano", desc: "Dolazimo na dogovoreni termin i završavamo u najavljenom roku." },
];

export default function About() {
  return (
    <section id="o-nama" className="py-24 px-6 max-w-4xl mx-auto text-center">
      <ScrollReveal>
        <h2 className="font-heading text-3xl md:text-4xl text-heading">O nama</h2>
        <p className="mt-4 text-body leading-relaxed">
          DryShine je splitski obrt specijaliziran za dubinsko čišćenje automobila, tepiha
          i namještaja. Koristimo profesionalnu opremu i provjerene metode kako bismo
          uklonili i najtvrdokorniju prljavštinu, mrlje i neugodne mirise — bez oštećenja
          materijala.
        </p>
      </ScrollReveal>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {POINTS.map((point) => (
          <ScrollReveal key={point.title}>
            <h3 className="font-heading text-lg text-primary">{point.title}</h3>
            <p className="mt-2 text-sm text-body">{point.desc}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
