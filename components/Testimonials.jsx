import { testimonials } from "@/lib/accommodations";

export default function Testimonials({ locale }) {
  const approved = testimonials.filter((t) => t.approved);

  return (
    <div className="grid gap-px bg-bone/10 md:grid-cols-3">
      {approved.map((item, i) => (
        <figure key={i} className="bg-canopy p-8">
          <div className="flex gap-1 text-sage" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} filled={s < item.rating} />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-xl font-light leading-relaxed text-bone">
            “{item.review[locale]}”
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-sm">
            <span className="h-px w-6 bg-brass/50" />
            <span>
              <span className="font-medium text-bone">{item.name}</span>
              <span className="block text-xs text-ash">{item.accommodation}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Star({ filled }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.9 6.2 20.9l1.1-6.47L2.6 9.85l6.5-.95L12 2.5z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity={filled ? 1 : 0.3}
      />
    </svg>
  );
}
