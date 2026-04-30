"use client";

import Image from "next/image";

export default function AboutIntro() {
  return (
    <section
      className="relative bg-[#0A0A0A] overflow-hidden py-16 lg:py-20"
      aria-label="About Barbara Balduini"
    >
      {/* ── Row 1: BARBARA · Photo · BALDUINI ── */}
      <div className="relative flex items-center justify-center">
        {/* "Barbara" — far left, bleeds to edge */}
        <div className="flex-1 flex items-center justify-start pl-6 lg:pl-12 xl:pl-20 pr-4">
          <span
            className="font-sans font-light select-none leading-none whitespace-nowrap"
            style={{
              fontSize: "clamp(3.5rem, 9vw, 9rem)",
              color: "#D4C3A3",
              letterSpacing: "-0.02em",
            }}
          >
            Barbara
          </span>
        </div>

        {/* Portrait — center column */}
        <div
          className="shrink-0 relative z-10"
          style={{ width: "clamp(220px, 28vw, 380px)" }}
        >
          <div
            className="overflow-hidden mx-auto"
            style={{
              borderRadius: "0 0 200px 200px",
              height: "clamp(300px, 42vw, 520px)",
              width: "100%",
              background: "#111111",
            }}
          >
            <Image
              src="/images/home/perfil.avif"
              alt="Bárbara Balduini"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* "Balduini" — far right, bleeds to edge */}
        <div className="flex-1 flex items-center justify-end pr-6 lg:pr-12 xl:pr-20 pl-4">
          <span
            className="font-sans font-light select-none leading-none whitespace-nowrap"
            style={{
              fontSize: "clamp(3.5rem, 9vw, 9rem)",
              color: "#D4C3A3",
              letterSpacing: "-0.02em",
            }}
          >
            Balduini
          </span>
        </div>
      </div>

      {/* ── Row 2: Tagline (left) · Bio (right) ── */}
      <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12 mt-10 lg:mt-12 px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto">
        {/* Left — tagline */}
        <div className="lg:w-[45%] shrink-0">
          <p
            className="font-sans font-light leading-tight"
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
              color: "#D4C3A3",
              letterSpacing: "-0.01em",
            }}
          >
            An experience that leaves{" "}
            <br />
            <em
              className="font-signature not-italic"
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                color: "#D4C3A3",
                fontStyle: "italic",
              }}
            >
              a lasting impression!
            </em>
          </p>
        </div>

        {/* Right — bio paragraph */}
        <div className="lg:w-[45%]">
          <p
            className="font-sans font-normal leading-relaxed"
            style={{
              fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
              color: "#666666",
              maxWidth: "480px",
            }}
          >
            Hi, I&apos;m Bárbara Balduini — a designer specializing in product
            design and human interactions. I&apos;m passionate about creating
            unique and effective solutions and emotions for my clients, and I
            bring a personal touch to every project. Let&apos;s work together to
            bring your vision to life!
          </p>
        </div>
      </div>
    </section>
  );
}
