"use client";

import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function AboutIntro() {
  return (
    <section
      className="relative bg-bg-primary overflow-hidden py-16 lg:py-20"
      aria-label="About Barbara Balduini"
    >
      {/* ── Row 1: BARBARA · Photo · BALDUINI ── */}
      <div className="relative flex items-center justify-center">
        {/* "Barbara" — far left, bleeds to edge */}
        <FadeIn delay={0.1} duration={0.8} direction="right" className="flex-1 flex items-center justify-start pl-6 lg:pl-12 xl:pl-20 pr-4">
          <span
            className="font-sans font-light select-none leading-none whitespace-nowrap text-accent"
            style={{
              fontSize: "clamp(3.5rem, 9vw, 9rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Barbara
          </span>
        </FadeIn>

        {/* Portrait — center column */}
        <FadeIn delay={0.2} duration={0.8}
          className="shrink-0 relative z-10"
          style={{ width: "clamp(220px, 28vw, 380px)" }}
        >
          <div
            className="overflow-hidden mx-auto bg-bg-secondary"
            style={{
              borderRadius: "0 0 200px 200px",
              height: "clamp(300px, 42vw, 520px)",
              width: "100%",
            }}
          >
            <Image
              src="/images/home/perfil.avif"
              alt="Bárbara Balduini"
              fill
              className="object-cover object-top"
            />
          </div>
        </FadeIn>

        {/* "Balduini" — far right, bleeds to edge */}
        <FadeIn delay={0.3} duration={0.8} direction="left" className="flex-1 flex items-center justify-end pr-6 lg:pr-12 xl:pr-20 pl-4">
          <span
            className="font-sans font-light select-none leading-none whitespace-nowrap text-accent"
            style={{
              fontSize: "clamp(3.5rem, 9vw, 9rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Balduini
          </span>
        </FadeIn>
      </div>

      {/* ── Row 2: Tagline (left) · Bio (right) ── */}
      <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12 mt-10 lg:mt-12 px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto">
        {/* Left — tagline */}
        <FadeIn delay={0.4} duration={0.8} className="lg:w-[45%] shrink-0">
          <p
            className="font-sans font-light leading-tight text-accent"
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
              letterSpacing: "-0.01em",
            }}
          >
            An experience that leaves{" "}
            <br />
            <em
              className="font-signature not-italic text-accent"
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontStyle: "italic",
              }}
            >
              a lasting impression!
            </em>
          </p>
        </FadeIn>

        {/* Right — bio paragraph */}
        <FadeIn delay={0.5} duration={0.8} className="lg:w-[45%]">
          <p
            className="font-sans font-normal leading-relaxed text-text-secondary"
            style={{
              fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
              maxWidth: "480px",
            }}
          >
            Hi, I&apos;m Bárbara Balduini — a designer specializing in product
            design and human interactions. I&apos;m passionate about creating
            unique and effective solutions and emotions for my clients, and I
            bring a personal touch to every project. Let&apos;s work together to
            bring your vision to life!
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
