import ScrollReveal from "@/components/ScrollReveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const SERVICES = [
  {
    key: "auto",
    title: "Auto",
    desc: "Dubinsko pranje sjedala, tepiha i obloga u vozilu — uklanjamo mrlje, prašinu i neugodne mirise.",
    before: "/images/auto-before.jpg",
    after: "/images/auto-after.jpg",
  },
  {
    key: "tepisi",
    title: "Tepisi",
    desc: "Profesionalno pranje tepiha svih vrsta, vraćamo boju i strukturu vlakana.",
    before: "/images/tepisi-before.jpg",
    after: "/images/tepisi-after.jpg",
  },
  {
    key: "namjestaj",
    title: "Namještaj",
    desc: "Fotelje, kauči i madraci — dubinsko čišćenje tapeciranog namještaja bez oštećenja materijala.",
    before: "/images/namjestaj-before.jpg",
    after: "/images/namjestaj-after.jpg",
  },
];

export default function Services() {
  return (
    <section id="usluge" className="py-24 px-6 max-w-6xl mx-auto">
      <ScrollReveal className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-heading">Usluge</h2>
        <p className="mt-2 text-body">Povucite klizač da vidite razliku.</p>
      </ScrollReveal>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {SERVICES.map((service) => (
          <ScrollReveal key={service.key}>
            <h3 className="font-heading text-lg text-primary">{service.title}</h3>
            <p className="mt-2 text-sm text-body">{service.desc}</p>
            <div className="mt-4">
              <BeforeAfterSlider beforeSrc={service.before} afterSrc={service.after} alt={service.title} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
