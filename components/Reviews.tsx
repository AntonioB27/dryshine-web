import ScrollReveal from "@/components/ScrollReveal";
import { reviews } from "@/lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="text-primary" role="img" aria-label={`${rating} od 5 zvjezdica`}>
      {"★".repeat(rating)}
      <span className="text-body/30">{"★".repeat(5 - rating)}</span>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="recenzije" className="py-24 px-6 max-w-5xl mx-auto">
      <ScrollReveal className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-heading">Recenzije</h2>
      </ScrollReveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <ScrollReveal key={review.name}>
            <div className="border border-primary/20 rounded-lg p-6 h-full">
              <Stars rating={review.rating} />
              <p className="mt-3 text-sm text-body italic">&ldquo;{review.quote}&rdquo;</p>
              <p className="mt-3 text-sm text-heading font-heading">{review.name}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
