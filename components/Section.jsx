export default function Section({ id, eyebrow, title, subtitle, children, tone = "ivory" }) {
  const bg =
    tone === "beige"
      ? "bg-sand-beige/30"
      : tone === "white"
      ? "bg-warm-white"
      : "bg-ivory";

  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${bg}`}>
      <div className="container-dv">
        {(eyebrow || title) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && (
              <h2 className="heading text-4xl md:text-5xl leading-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base text-soft-gray">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
