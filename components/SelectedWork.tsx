"use client";

import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    id: "01",
    title: "Avon - Virtual Experience",
    tags: ["Hybrid Experience + UI"],
    image: "/images/home/case_1.jpg",
    href: "/work/avon",
  },
  {
    id: "02",
    title: "Airbnb",
    tags: ["Product Design"],
    image: "/images/home/case_2.jpg",
    href: "/work/airbnb",
  },
  {
    id: "03",
    title: "Decathlon",
    tags: ["E-commerce + UI"],
    image: "/images/home/case_3.jpg",
    href: "/work/decathlon",
  },
  {
    id: "04",
    title: "Data Intelligence Dashboard",
    tags: ["UX Research + Data"],
    image: "/images/home/case_4.jpg",
    href: "/work/data-dashboard",
  },
  {
    id: "05",
    title: "Smart Retail App",
    tags: ["Mobile + AI"],
    image: "/images/home/case_5.jpg",
    href: "/work/smart-retail",
  },
  {
    id: "06",
    title: "Fintech Design System",
    tags: ["Design System"],
    image: "/images/home/case_6.jpg",
    href: "/work/fintech-system",
  },
];

export default function SelectedWork() {
  return (
    <section
      className="py-24 lg:py-32 bg-[#0A0A0A]"
      aria-label="Selected work"
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-row items-center justify-between gap-6 mb-12">
          <h2 className="font-sans font-light text-[#D4C3A3] tracking-tight" style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)" }}>
            Selected Work
          </h2>
          <Link
            href="/work"
            className="group flex items-center gap-3 text-white/50 hover:text-[#D4C3A3] transition-colors"
          >
            <span className="font-sans text-xs font-bold uppercase tracking-widest hidden sm:inline-block">
              See All
            </span>
            <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#D4C3A3]/40 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={project.href}
              className="group block relative overflow-hidden bg-[#111] rounded-sm"
              style={{ minHeight: "400px" }}
            >
              {/* Image */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Bottom Frosted Bar */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5 bg-white/10 backdrop-blur-md border-t border-white/5 flex flex-col xl:flex-row xl:items-center justify-between gap-2 transition-colors duration-300 group-hover:bg-white/15">
                <h3 className="font-sans text-[1rem] lg:text-[1.1rem] text-white/90 tracking-wide font-normal truncate">
                  {project.title}
                </h3>
                <span className="font-sans text-[0.65rem] font-bold uppercase tracking-widest text-white/50 shrink-0">
                  {project.tags.join(" + ")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
