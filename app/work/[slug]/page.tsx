import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { getProjectBySlug, getNextProject, projects } from "@/data/projects";

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };
  
  return {
    title: `${project.title} — Case Study`,
    description: project.overview?.challenge?.substring(0, 160) || `Case study for ${project.title}.`,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  
  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <Navbar />
      <main className="bg-bg-primary min-h-screen pt-32 pb-24 transition-colors duration-300">
        
        {/* ── CASE HEADER ── */}
        <section className="section-container mb-16">
          <FadeIn className="max-w-4xl">
            <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent mb-6">
              Case Study
            </p>
            <h1 
              className="font-sans font-light text-text-primary leading-tight mb-8"
              style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)", letterSpacing: "-0.02em" }}
            >
              {project.title}
            </h1>
            
            <div className="flex flex-wrap gap-4">
              {project.tags.map((tag) => (
                <span key={tag} className="font-sans text-[0.7rem] font-medium uppercase tracking-wider px-3 py-1.5 rounded-full border border-border-subtle text-text-secondary bg-black/5 dark:bg-white/5">
                  {tag}
                </span>
              ))}
              {project.year && (
                <span className="font-sans text-[0.7rem] font-medium uppercase tracking-wider px-3 py-1.5 rounded-full border border-border-subtle text-text-secondary bg-black/5 dark:bg-white/5">
                  {project.year}
                </span>
              )}
            </div>
          </FadeIn>
        </section>

        {/* ── HERO IMAGE ── */}
        <section className="section-container mb-24">
          <FadeIn delay={0.2} className="w-full aspect-[16/9] md:aspect-[21/9] bg-bg-secondary rounded-xl border border-border-subtle relative overflow-hidden group">
            {project.heroImage ? (
              <Image 
                src={project.heroImage} 
                alt={`${project.title} - Hero Banner`} 
                fill 
                priority
                className="object-cover" 
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-text-secondary font-sans text-xs uppercase tracking-widest opacity-50">
                Image Placeholder
              </div>
            )}
          </FadeIn>
        </section>

        {/* ── OVERVIEW ── */}
        <section className="section-container mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <FadeIn delay={0.1} className="md:col-span-2">
              <h2 className="font-sans text-xl text-accent mb-6">Challenge</h2>
              <p className="text-body text-[1.05rem] leading-relaxed text-text-secondary mb-8">
                {project.overview?.challenge || "Content coming soon..."}
              </p>
              
              <h2 className="font-sans text-xl text-accent mb-6">Goal</h2>
              {project.overview?.goal ? (
                project.overview.goal.map((paragraph, i) => (
                  <p key={i} className={`text-body text-[1.05rem] leading-relaxed text-text-secondary ${i === project.overview!.goal.length - 1 ? 'mb-8' : 'mb-4'}`}>
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-body text-[1.05rem] leading-relaxed text-text-secondary mb-8">Content coming soon...</p>
              )}

              <h2 className="font-sans text-xl text-accent mb-6">Result</h2>
              <p className="text-body text-[1.05rem] leading-relaxed text-text-secondary mb-4">
                {project.overview?.result || "Content coming soon..."}
              </p>
              {project.overview?.link && (
                <p className="text-body text-[1.05rem] leading-relaxed text-text-secondary">
                  See more in{" "}
                  <a href={project.overview.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline transition-colors">
                    {project.overview.link}
                  </a>.
                </p>
              )}
            </FadeIn>
            
            <FadeIn delay={0.3} className="flex flex-col gap-8 p-8 bg-bg-secondary rounded-xl border border-border-subtle h-fit">
              <div>
                <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.15em] text-text-secondary opacity-60 mb-2">Role</p>
                <p className="font-sans text-sm text-text-primary opacity-90">{project.metadata?.role || "TBD"}</p>
              </div>
              <div>
                <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.15em] text-text-secondary opacity-60 mb-2">Timeline</p>
                <p className="font-sans text-sm text-text-primary opacity-90">{project.metadata?.timeline || "TBD"}</p>
              </div>
              <div>
                <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.15em] text-text-secondary opacity-60 mb-2">Platform</p>
                <p className="font-sans text-sm text-text-primary opacity-90">{project.metadata?.platform || "TBD"}</p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── CONTENT IMAGES ── */}
        <section className="section-container mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.images && project.images.length > 0 ? (
              project.images.map((img, i) => (
                <FadeIn key={i} delay={0.1 * (i + 1)} className="w-full aspect-square bg-bg-secondary rounded-xl border border-border-subtle relative overflow-hidden">
                  <Image src={img} alt={`${project.title} Detail ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" />
                </FadeIn>
              ))
            ) : (
              // Fallback placeholders if no images exist
              <>
                <FadeIn delay={0.1} className="w-full aspect-square bg-bg-secondary rounded-xl border border-border-subtle relative flex items-center justify-center">
                  <span className="text-text-secondary font-sans text-xs uppercase tracking-widest opacity-50">Image Placeholder</span>
                </FadeIn>
                <FadeIn delay={0.2} className="w-full aspect-square bg-bg-secondary rounded-xl border border-border-subtle relative flex items-center justify-center">
                  <span className="text-text-secondary font-sans text-xs uppercase tracking-widest opacity-50">Image Placeholder</span>
                </FadeIn>
              </>
            )}
          </div>
        </section>

        {/* ── NEXT PROJECT NAV ── */}
        <section className="section-container border-t border-border-subtle pt-16 flex justify-between items-center">
          <FadeIn direction="right">
            <Link href="/work" className="group flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors">
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
              <span className="font-sans text-sm uppercase tracking-wider">All Work</span>
            </Link>
          </FadeIn>
          
          <FadeIn direction="left">
            <Link href={`/work/${nextProject.slug}`} className="group flex items-center gap-4 text-right">
              <div className="hidden sm:block">
                <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.15em] text-text-secondary opacity-70 mb-1 group-hover:opacity-100 transition-opacity">Next Project</p>
                <p className="font-sans text-lg text-accent group-hover:text-text-primary transition-colors">{nextProject.title}</p>
              </div>
              <div className="w-12 h-12 rounded-full border border-border-subtle flex items-center justify-center group-hover:border-accent group-hover:bg-accent/5 transition-all text-text-secondary group-hover:text-accent">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </Link>
          </FadeIn>
        </section>

      </main>
      <Footer />
    </>
  );
}
