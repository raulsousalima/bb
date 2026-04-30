"use client";

// Brand logos as inline SVGs / wordmarks (replace with real logo files in /public/images/logos/)
const logos = [
  {
    name: "dhauz",
    svg: (
      <svg viewBox="0 0 80 24" fill="currentColor" className="h-5 w-auto">
        <text x="0" y="18" fontFamily="Syne, sans-serif" fontSize="18" fontWeight="700">
          dhauz
        </text>
      </svg>
    ),
  },
  {
    name: "FIAT",
    svg: (
      <svg viewBox="0 0 60 24" fill="currentColor" className="h-5 w-auto">
        <text x="0" y="18" fontFamily="Syne, sans-serif" fontSize="18" fontWeight="700">
          FIAT
        </text>
      </svg>
    ),
  },
  {
    name: "Studio",
    svg: (
      <svg viewBox="0 0 80 24" fill="currentColor" className="h-5 w-auto">
        <text x="0" y="18" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="500" letterSpacing="2">
          STUDIO
        </text>
      </svg>
    ),
  },
  {
    name: "Nexus",
    svg: (
      <svg viewBox="0 0 80 24" fill="currentColor" className="h-5 w-auto">
        <text x="0" y="18" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="600">
          NEXUS
        </text>
      </svg>
    ),
  },
  {
    name: "Orbit",
    svg: (
      <svg viewBox="0 0 80 24" fill="currentColor" className="h-5 w-auto">
        <text x="0" y="18" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="400" letterSpacing="3">
          ORBIT
        </text>
      </svg>
    ),
  },
  {
    name: "Volta",
    svg: (
      <svg viewBox="0 0 80 24" fill="currentColor" className="h-5 w-auto">
        <text x="0" y="18" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="600">
          VOLTA
        </text>
      </svg>
    ),
  },
];

// Duplicate for seamless infinite scroll
const allLogos = [...logos, ...logos, ...logos];

export default function LogoMarquee() {
  return (
    <section
      className="py-12 border-y border-white/[0.06] overflow-hidden bg-[#0A0A0A]"
      aria-label="Clients and brands"
    >
      {/* Label */}
      <p className="text-center label-accent mb-8 opacity-60">
        Trusted by forward-thinking companies
      </p>

      {/* Marquee Track */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #0A0A0A, transparent)" }}
        />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #0A0A0A, transparent)" }}
        />

        <div className="flex overflow-hidden">
          <div
            className="flex items-center gap-16 text-white/30 hover:text-white/40 transition-colors"
            style={{
              animation: "marquee 30s linear infinite",
              width: "max-content",
            }}
          >
            {allLogos.map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-16 shrink-0"
                title={logo.name}
              >
                <span className="shrink-0">{logo.svg}</span>
                {/* Dot separator */}
                <span className="text-white/15 text-lg shrink-0">·</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
