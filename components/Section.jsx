// Grounds alternate between canopy (dark shade) and limewash (warm paper),
// following the hero's descent from canopy shadow into interior light.
const TONES = {
  canopy: {
    wrap: "bg-canopy text-bone",
    heading: "text-bone",
    sub: "text-ash",
    rule: "bg-bone/15",
  },
  "canopy-700": {
    wrap: "bg-canopy-700 text-bone",
    heading: "text-bone",
    sub: "text-ash",
    rule: "bg-bone/15",
  },
  paper: {
    wrap: "bg-limewash text-ink",
    heading: "text-ink",
    sub: "text-olivegray",
    rule: "bg-ink/15",
  },
  sand: {
    wrap: "bg-sand text-ink",
    heading: "text-ink",
    sub: "text-olivegray",
    rule: "bg-ink/15",
  },
};

export default function Section({
  id,
  index,
  title,
  subtitle,
  children,
  tone = "canopy",
}) {
  const c = TONES[tone] || TONES.canopy;

  return (
    <section id={id} className={`scroll-mt-20 py-24 md:py-32 ${c.wrap}`}>
      <div className="container-dv">
        {title && (
          <header className="mb-14 max-w-3xl">
            {/* Heading leads; the index rides beside it, not as a kicker above. */}
            <div className="flex items-baseline gap-5">
              {index && (
                <span className="font-display text-sm text-sage">{index}</span>
              )}
              <h2 className={`font-display text-display font-light ${c.heading}`}>
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className={`mt-5 measure text-lg leading-relaxed ${c.sub}`}>
                {subtitle}
              </p>
            )}
            <span className={`mt-8 block h-px w-full ${c.rule}`} />
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
