import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About — Bárbara Balduini | Product Designer",
  description:
    "Meet Bárbara Balduini — a Product Designer specializing in experience design, UX research, and strategy.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg-primary min-h-screen transition-colors duration-300">

        {/* ── HERO SECTION ── */}
        <section className="relative min-h-screen flex flex-col lg:flex-row items-stretch overflow-hidden pt-24">
          {/* Left — Portrait */}
          <div className="relative lg:w-1/2 flex-shrink-0 flex items-end justify-center min-h-[60vh] lg:min-h-screen overflow-hidden">
            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 30% 0%, rgb(var(--accent) / 0.06) 0%, transparent 70%)",
              }}
            />
            <div className="relative w-full h-full flex items-end justify-center">
              <Image
                src="/images/home/perfil.avif"
                alt="Bárbara Balduini — Product Designer"
                fill
                priority
                className="object-cover object-top"
              />
              {/* Bottom fade overlay */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg-primary to-transparent" />
            </div>
          </div>

          {/* Right — Text content */}
          <div className="lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 xl:px-24 py-16 lg:py-0">
            {/* Label */}
            <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-8">
              About Me
            </p>

            {/* Name heading */}
            <h1
              className="font-sans font-light text-accent leading-none mb-8"
              style={{ fontSize: "clamp(3rem, 6vw, 6rem)", letterSpacing: "-0.03em" }}
            >
              Bárbara
              <br />
              Balduini
            </h1>

            {/* Value proposition */}
            <p
              className="font-sans font-normal text-text-secondary leading-relaxed mb-10"
              style={{ fontSize: "clamp(1rem, 1.4vw, 1.25rem)", maxWidth: "480px" }}
            >
              A Product Designer turning complex challenges into intuitive,
              human-centered experiences that leave a lasting impression.
            </p>

            {/* Email CTA */}
            <a
              href="mailto:hello@barbarabalduini.com"
              className="group inline-flex items-center gap-3 text-accent hover:text-text-primary transition-colors duration-300 w-fit"
            >
              <span className="font-sans text-sm font-medium">
                hello@barbarabalduini.com
              </span>
              <span className="w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center group-hover:border-text-primary/50 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </span>
            </a>

            {/* Scroll hint */}
            <div className="absolute bottom-10 left-1/2 lg:left-auto lg:right-16 xl:right-24 -translate-x-1/2 lg:translate-x-0 flex flex-col items-center gap-2 opacity-30">
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-text-primary">
                Scroll to discover
              </span>
              <div className="w-px h-12 bg-gradient-to-b from-text-primary to-transparent" />
            </div>
          </div>
        </section>

        {/* ── BIO SECTION ── */}
        <section className="py-24 lg:py-32 bg-bg-primary">
          <div className="section-container">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

              {/* Left — heading */}
              <div className="lg:w-[40%] shrink-0">
                <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-6">
                  Your Partner
                </p>
                <h2
                  className="font-sans font-light text-accent leading-tight"
                  style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", letterSpacing: "-0.02em" }}
                >
                  Your partner to{" "}
                  <em
                    style={{
                      fontFamily: "'Great Vibes', cursive",
                      fontStyle: "italic",
                      fontSize: "clamp(2.2rem, 4vw, 4rem)",
                    }}
                  >
                    create solutions
                  </em>
                </h2>

                {/* Working photo */}
                <div className="mt-10 relative overflow-hidden rounded-2xl aspect-[4/3]">
                  <Image
                    src="/images/home/case_4.jpg"
                    alt="Bárbara working"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
              </div>

              {/* Right — bio paragraphs */}
              <div className="lg:w-[60%] flex flex-col gap-8 pt-2 lg:pt-16">
                <p
                  className="font-sans font-normal text-text-secondary leading-relaxed"
                  style={{ fontSize: "clamp(1rem, 1.2vw, 1.1rem)" }}
                >
                  I&apos;m a Product Designer with deep expertise in{" "}
                  <span className="text-text-primary">Experience Design</span> and{" "}
                  <span className="text-text-primary">UX Research</span>. My work bridges
                  strategy and creativity — translating complex business challenges into
                  clean, functional, and emotionally resonant digital products.
                </p>

                <p
                  className="font-sans font-normal text-text-secondary leading-relaxed"
                  style={{ fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)" }}
                >
                  With a background spanning fintech, e-commerce, SaaS platforms, and
                  B2B enterprise tools, I&apos;ve led end-to-end design processes —
                  from discovery and research through final handoff — always ensuring
                  user needs and business goals are in alignment.
                </p>

                <p
                  className="font-sans font-normal text-text-secondary leading-relaxed"
                  style={{ fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)" }}
                >
                  I believe great design isn&apos;t just about how something looks —
                  it&apos;s about how it works, feels, and creates lasting impressions.
                  Every project is an opportunity to craft experiences that genuinely
                  improve people&apos;s lives.
                </p>

                {/* Skills grid */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {[
                    "Product Design",
                    "UX Research",
                    "Design Systems",
                    "Prototyping",
                    "UX Strategy",
                    "Dev Handoff",
                  ].map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 border border-border-subtle rounded-xl px-5 py-3 bg-bg-secondary/60"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
                      <span className="font-sans text-sm text-text-secondary">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT LINKS ── */}
        <section className="py-20 bg-bg-secondary border-y border-border-subtle">
          <div className="section-container">
            <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-text-secondary/60 mb-10 text-center">
              Get In Touch
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:hello@barbarabalduini.com"
                className="group flex items-center gap-4 border border-border-medium rounded-full px-8 py-4 hover:border-accent/40 transition-all duration-300 hover:bg-accent/5 w-full sm:w-auto justify-center"
              >
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <span className="font-sans text-sm font-medium uppercase tracking-widest text-text-secondary group-hover:text-text-primary transition-colors">
                  Email
                </span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border border-border-medium rounded-full px-8 py-4 hover:border-accent/40 transition-all duration-300 hover:bg-accent/5 w-full sm:w-auto justify-center"
              >
                <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span className="font-sans text-sm font-medium uppercase tracking-widest text-text-secondary group-hover:text-text-primary transition-colors">
                  LinkedIn
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="py-10 overflow-hidden bg-bg-primary">
          <div className="marquee-track gap-8">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className={`font-sans text-4xl font-light whitespace-nowrap px-6 ${
                  i % 2 === 0
                    ? "text-text-primary/10"
                    : "text-accent/20"
                }`}
                style={{ letterSpacing: "-0.02em" }}
              >
                {i % 2 === 0 ? "LET'S TALK" : "+++"}
              </span>
            ))}
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
