"use client";

const steps = [
  {
    number: "01",
    title: "DISCOVERY & ALIGNMENT",
    description:
      "Before we start, we define how I can best support your project. What are the challenges, goals, and opportunities? How can experience design elevate your business and user engagement?",
    tags: ["Understanding your needs", "Stakeholder Interviews", "Problem Definition"],
    label: "DO WE MATCH?",
  },
  {
    number: "02",
    title: "BENCHMARK & USER RESEARCH",
    description:
      "Understanding users through competitive benchmarking, qualitative research, and usability testing. Real insights drive decisions — not assumptions.",
    tags: ["Competitive Analysis", "User Interviews", "Usability Testing"],
    label: "GATHERING INSIGHTS",
  },
  {
    number: "03",
    title: "UX STRATEGY & ARCHITECTURE",
    description:
      "Translating research into a clear product strategy — defining user flows, site maps, and content hierarchy before touching visual design.",
    tags: ["User Flows", "Site Maps", "Wireframes"],
    label: "STRUCTURING",
  },
  {
    number: "04",
    title: "VISUAL & INTERACTIVE EXPERIENCE",
    description:
      "Crafting pixel-perfect, high-fidelity interfaces with interactive prototypes that feel real. Every micro-interaction is intentional and purposeful.",
    tags: ["UI Design", "Prototyping", "Design Systems"],
    label: "DESIGNING",
  },
  {
    number: "05",
    title: "FINAL VALIDATION & SUPPORT",
    description:
      "Iterating based on real feedback and supporting development handoff to ensure the vision is executed with fidelity. Design doesn't stop at delivery.",
    tags: ["A/B Testing", "Dev Handoff", "Iteration"],
    label: "HANDOFF",
  },
];

export default function Process() {
  return (
    <section
      className="py-24 lg:py-32 bg-bg-primary relative overflow-hidden"
      aria-label="Design process timeline"
    >
      <div className="section-container relative z-10">
        {/* Centered Header */}
        <div className="text-center mb-24 flex flex-col items-center">
          <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-text-secondary mb-6">
            The Process
          </p>
          <h2 className="font-sans font-light text-accent mb-6 leading-tight" style={{ fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)", letterSpacing: "-0.02em" }}>
            End-to-End Product Design
            <br />
            Process
          </h2>
          <p className="text-body max-w-lg text-text-secondary text-lg">
            My process ensures that I create a product tailored<br />to your business and users needs.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-[1050px] mx-auto pt-16">
          {/* Vertical Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-subtle -translate-x-1/2 hidden md:block" />
          
          {/* Mobile Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border-subtle md:hidden" />

          {/* Top Arrow Icon */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-bg-secondary border border-border-subtle text-text-secondary z-10">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
            </svg>
          </div>

          <div className="flex flex-col gap-8 md:gap-2 relative pt-8 md:pt-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.number} className="relative flex flex-col md:flex-row items-center w-full">
                  
                  {/* Center Number Marker */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-bg-secondary border border-border-subtle z-20 font-sans text-[0.7rem] font-medium text-text-secondary tracking-wider shadow-xl">
                    {step.number}
                  </div>

                  {/* Desktop Layout: Cards alternate left/right */}
                  <div className={`w-full md:w-1/2 pl-24 md:pl-0 flex flex-col ${isEven ? "md:pr-12 lg:pr-20 items-start md:items-end" : "md:pl-12 lg:pl-20 md:ml-auto items-start"}`}>
                    <div className="card-base w-full max-w-[450px] p-8 lg:p-10 border border-border-subtle bg-bg-secondary/80 backdrop-blur-md text-left">
                      <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.15em] text-text-secondary opacity-60 mb-3">
                        {step.label}
                      </p>
                      <h3 className="font-sans font-medium text-accent text-xl lg:text-2xl mb-4 tracking-wide">
                        {step.title}
                      </h3>
                      <p className="text-body text-[0.95rem] leading-relaxed mb-6 text-text-secondary">
                        {step.description}
                      </p>
                      
                      <ul className="flex flex-col gap-3">
                        {step.tags.map((tag) => (
                          <li key={tag} className="flex items-center gap-3 font-sans text-[0.85rem] text-text-secondary opacity-80">
                            <span className="w-1 h-1 rounded-full bg-border-subtle shrink-0" />
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
