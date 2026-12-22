import { testimonials } from "@/lib/accommodations";

export default function Testimonials({ locale }) {
  const approved = testimonials.filter((t) => t.approved);

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {approved.map((item, i) => (
        <figure
          key={i}
          className="rounded-2xl border border-sand-beige bg-warm-white p-7"
        >
          <div className="mb-4 flex gap-1 text-champagne" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, s) => (
              <span key={s} className={s < item.rating ? "" : "opacity-25"}>
                ★
              </span>
            ))}
          </div>
          <blockquote className="heading text-lg leading-relaxed text-charcoal/90">
            “{item.review[locale]}”
          </blockquote>
          <figcaption className="mt-5 text-sm">
            <span className="font-medium text-charcoal">{item.name}</span>
            <span className="block text-xs text-soft-gray">
              {item.accommodation}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
