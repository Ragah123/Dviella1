// Ornamen sudut terinspirasi kain tapis Lampung — motif tumpal (pucuk rebung)
// dan belah ketupat bergaris, digambar sebagai SVG garis halus.
// Netral, geometris; dipakai sebagai aksen sudut berwarna brass/sage opacity rendah.

export default function TapisOrnament({
  className = "",
  // posisi sudut: tl | tr | bl | br
  corner = "tr",
  tone = "brass", // brass | sage | bone
}) {
  const rotate = {
    tl: "rotate-180",
    tr: "-scale-x-100",
    bl: "scale-x-100 rotate-180 -scale-y-100",
    br: "",
  }[corner];

  const stroke = {
    brass: "text-brass",
    sage: "text-sage",
    bone: "text-bone",
  }[tone];

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${stroke} ${rotate} ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
        {/* Baris tumpal (segitiga pucuk rebung) di tepi */}
        <path d="M8 152 L24 120 L40 152 M40 152 L56 120 L72 152 M72 152 L88 120 L104 152 M104 152 L120 120 L136 152 M136 152 L152 120 L168 152" opacity="0.9" />
        {/* Garis tumpal bagian dalam (echo) */}
        <path d="M24 146 L24 128 M56 146 L56 128 M88 146 L88 128 M120 146 L120 128" opacity="0.5" />

        {/* Pita belah ketupat di sisi kanan */}
        <path d="M152 8 L136 24 L152 40 L168 24 Z" opacity="0.8" />
        <path d="M152 44 L140 56 L152 68 L164 56 Z" opacity="0.6" />
        <path d="M152 72 L142 82 L152 92 L162 82 Z" opacity="0.45" />

        {/* Titik-titik isian khas tapis */}
        <circle cx="152" cy="24" r="1.4" fill="currentColor" stroke="none" opacity="0.8" />
        <circle cx="24" cy="137" r="1.4" fill="currentColor" stroke="none" opacity="0.8" />
        <circle cx="88" cy="137" r="1.4" fill="currentColor" stroke="none" opacity="0.8" />

        {/* Garis bingkai sudut */}
        <path d="M112 152 L152 152 L152 112" opacity="0.35" />
      </g>
    </svg>
  );
}
