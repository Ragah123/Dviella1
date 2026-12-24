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

import TapisOrnament from "@/components/TapisOrnament";
import Reveal from "@/components/Reveal";

export default function Section({
  id,
  index,
  title,
  subtitle,
  children,
  tone = "canopy",
  ornament = false, // show a subtle tapis corner accent
}) {
  const c = TONES[tone] || TONES.canopy;
  const isPaper = tone === "paper" || tone === "sand";

  return (
    <section
      id={id}
      className={`relative scroll-mt-20 overflow-hidden py-24 md:py-32 ${c.wrap}`}
    >
      {ornament && (
        <TapisOrnament
          corner="tr"
          tone={isPaper ? "sage" : "brass"}
          className={`absolute right-0 top-0 h-28 w-28 md:h-40 md:w-40 ${
            isPaper ? "opacity-[0.18]" : "opacity-20"
          }`}
        />
      )}
      <div className="container-dv relative">
        {title && (
          <Reveal as="header" className="mb-14 max-w-3xl">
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
          </Reveal>
        )}
        <Reveal delay={100}>{children}</Reveal>
      </div>
    </section>
  );
}
