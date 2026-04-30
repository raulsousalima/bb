"use client";

const services = [
  {
    number: "01",
    title: "User Research",
    description:
      "Understanding users through qualitative and quantitative research — interviews, usability testing, surveys, and data analysis to uncover real needs.",
    tags: ["Interviews", "Usability Testing", "Data Analysis"],
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Product Design",
    description:
      "Crafting intuitive digital products from wireframes to high-fidelity interfaces — always balancing business goals with user needs.",
    tags: ["Wireframing", "UI Design", "Prototyping"],
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Experience Design",
    description:
      "Designing end-to-end digital experiences that feel seamless — from journey mapping and information architecture to interaction design.",
    tags: ["Journey Mapping", "IA", "Interaction Design"],
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="py-24 lg:py-32 bg-bg-primary transition-colors duration-300" aria-label="My services">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <p className="label-accent mb-3">What I do</p>
            <h2 className="heading-section text-text-primary">
              My Services
            </h2>
          </div>
          <p className="text-body max-w-xs text-right hidden sm:block">
            A focused set of disciplines to take your product from idea to reality.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <article
              key={service.number}
              className="card-base p-8 flex flex-col gap-5 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Number + Icon Row */}
              <div className="flex items-center justify-between">
                <span className="label-accent text-lg font-bold" style={{ letterSpacing: "0.05em" }}>
                  {service.number}
                </span>
                <span className="text-text-secondary opacity-50 group-hover:text-accent transition-colors duration-300">
                  {service.icon}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-border-subtle" />

              {/* Title */}
              <h3 className="heading-card text-text-primary group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-body flex-1">{service.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-sans text-[0.65rem] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full border border-border-subtle text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
