"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-bg-primary pb-32"
      aria-label="Hero section"
    >
      {/* Ambient glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212,195,163,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Portrait Image */}
      <FadeIn delay={0.1} duration={1} className="relative z-10 mt-28 w-[340px] sm:w-[420px] lg:w-[480px]">
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: "0 0 220px 220px" }}
        >
          <Image
            src="/images/home/perfil.avif"
            alt="Bárbara Balduini — Product Designer"
            width={480}
            height={460}
            priority
            className="w-full h-[460px] object-cover object-top"
          />
        </div>
      </FadeIn>

      {/* Hero Heading */}
      <div className="relative z-10 w-full text-center px-4 mt-10 lg:mt-12">
        <FadeIn delay={0.3} duration={0.8}>
          <h1 className="heading-hero">
            Product Designer&nbsp;|&nbsp;Experience
            <br />
            <span>&amp; Strategy</span>
          </h1>
        </FadeIn>

        {/* Subtitle */}
        <FadeIn delay={0.4} duration={0.8}>
          <p className="mt-5 font-sans font-normal text-text-secondary text-base sm:text-lg tracking-wide max-w-md mx-auto">
            Designing experiences, products and solutions.
          </p>
        </FadeIn>


      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-text-primary">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-text-primary to-transparent" />
      </div>
    </section>
  );
}
