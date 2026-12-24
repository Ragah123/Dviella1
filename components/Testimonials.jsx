import { testimonials } from "@/lib/accommodations";

export default function Testimonials({ locale }) {
  const approved = testimonials.filter((t) => t.approved);

  return (
    <div className="grid gap-px bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
      {approved.map((item, i) => (
        <figure key={i} className="flex flex-col bg-canopy p-7">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5 text-sage" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} filled={s < item.rating} />
              ))}
            </div>
            <span className="text-xs font-semibold text-bone">{item.rating.toFixed(1)}</span>
          </div>
          <blockquote className="mt-5 flex-1 font-display text-lg font-light leading-relaxed text-bone">
            “{item.review[locale]}”
          </blockquote>
          <figcaption className="mt-6">
            <span className="block text-sm font-medium text-bone">{item.name}</span>
            <span className="block text-xs text-ash">
              {item.accommodation}{item.date ? ` · ${item.date}` : ""}
            </span>
            {item.source && (
              <span className="mt-2 inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-caps text-sage">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {locale === "en" ? `Verified · ${item.source}` : `Terverifikasi · ${item.source}`}
              </span>
            )}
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
