import ScrollReveal from "@/components/ScrollReveal";
import { pricingCategories, pricingNote } from "@/lib/pricing";

export default function Pricing() {
  return (
    <section id="cjenik" className="py-24 px-6 max-w-5xl mx-auto">
      <ScrollReveal className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-heading">Cjenik</h2>
      </ScrollReveal>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {pricingCategories.map((category) => (
          <ScrollReveal key={category.title}>
            <div className="border border-primary/20 rounded-lg p-6 h-full">
              <h3 className="font-heading text-lg text-primary">{category.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {category.items.map((item) => (
                  <li key={item.name} className="flex justify-between gap-4">
                    <span>{item.name}</span>
                    <span className="text-heading">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-body/70">{pricingNote}</p>
    </section>
  );
}
