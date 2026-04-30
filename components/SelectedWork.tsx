"use client";

import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

import { projects } from "@/data/projects";

export default function SelectedWork() {
  return (
    <section
      className="py-24 lg:py-32 bg-bg-primary"
      aria-label="Selected work"
    >
      <div className="section-container">
        {/* Header */}
        <FadeIn className="flex flex-row items-center justify-between gap-6 mb-12">
          <h2 className="font-sans font-light text-accent tracking-tight" style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)" }}>
            Selected Work
          </h2>
          <Link
            href="/work"
            className="group flex items-center gap-3 text-text-secondary hover:text-accent transition-colors"
          >
            <span className="font-sans text-xs font-bold uppercase tracking-widest hidden sm:inline-block">
              See All
            </span>
            <span className="w-8 h-8 rounded-full border border-border-subtle flex items-center justify-center group-hover:border-accent/40 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </span>
          </Link>
        </FadeIn>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={0.1 * index} duration={0.8}>
              <Link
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
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
