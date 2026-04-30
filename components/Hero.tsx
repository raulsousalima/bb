"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-[#0A0A0A]"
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
      <div className="relative z-10 mt-28 w-[340px] sm:w-[420px] lg:w-[480px]">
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
      </div>

      {/* Hero Heading */}
      <div className="relative z-10 w-full text-center px-4 mt-10 lg:mt-12">
        <h1 className="heading-hero">
          Product Designer&nbsp;
          <span className="text-white/40">|</span>
          &nbsp;Experience
          <br />
          <span>&amp; Strategy</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 font-sans font-normal text-[#888888] text-base sm:text-lg tracking-wide max-w-md mx-auto">
          Designing experiences, products and solutions.
        </p>

        {/* CTA Row */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link href="/work" className="btn-primary">
            View Work
          </Link>
          <Link href="/about" className="btn-outline">
            About Me
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-white">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
