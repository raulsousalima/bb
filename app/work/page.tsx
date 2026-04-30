import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Work — Bárbara Balduini | Product Designer",
  description:
    "See my best projects and how we can help bring your ideas to life.",
};

const stats = [
  { label: "Clients + Companies", value: "15+" },
  { label: "Projects + Products", value: "28+" },
  { label: "Happy Clients", value: "100%" },
];

import { projects } from "@/data/projects";

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg-primary min-h-screen transition-colors duration-300">

        {/* ── HERO ── */}
        <section className="relative flex flex-col items-center justify-center text-center pt-40 pb-24 px-6 overflow-hidden">
          {/* Ambient glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212,195,163,0.07) 0%, transparent 70%)",
            }}
          />

          {/* Title */}
          <h1
            className="font-sans font-light text-accent leading-none mb-6 relative z-10"
            style={{ fontSize: "clamp(4rem, 10vw, 10rem)", letterSpacing: "-0.03em" }}
          >
            Work
          </h1>

          {/* Subtitle */}
          <p
            className="font-sans font-normal text-text-secondary relative z-10"
            style={{ fontSize: "clamp(0.95rem, 1.3vw, 1.15rem)", maxWidth: "440px", lineHeight: 1.7 }}
          >
            See my best projects and how we can help bring
            <br />
            your ideas to life.
          </p>

          {/* Stats row */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-16 sm:gap-24 mt-20 w-full max-w-3xl">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex flex-col items-center gap-3">
                <span
                  className="font-sans font-bold uppercase tracking-widest text-text-secondary opacity-50"
                  style={{ fontSize: "0.6rem", letterSpacing: "0.18em" }}
                >
                  {stat.label}
                </span>
                <span
                  className="font-sans font-light text-accent leading-none"
                  style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", letterSpacing: "-0.03em" }}
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── PORTFOLIO GRID ── */}
        <section className="py-16 lg:py-24 bg-bg-primary" aria-label="Portfolio">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="group block relative overflow-hidden bg-bg-secondary rounded-sm"
                  style={{ minHeight: "400px" }}
                >
                  {/* Image */}
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {/* Bottom Frosted Bar */}
                  <div className="absolute bottom-0 left-0 right-0 px-6 py-5 bg-black/50 backdrop-blur-md border-t border-white/5 flex flex-col xl:flex-row xl:items-center justify-between gap-2 transition-colors duration-300 group-hover:bg-black/60">
                    <h3 className="font-sans text-[1rem] lg:text-[1.1rem] text-white tracking-wide font-normal truncate">
                      {project.title}
                    </h3>
                    <span className="font-sans text-[0.65rem] font-bold uppercase tracking-widest text-white/70 shrink-0">
                      {project.tags.join(" + ")}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
