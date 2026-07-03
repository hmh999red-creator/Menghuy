import { fetchProjects } from "@/lib/api";
import { SectionLabel } from "@/components/SectionLabel";
import ProjectsGrid from "@/components/ProjectsGrid";

export default async function Projects() {
  const projects = await fetchProjects();

  return (
    <section id="projects" className="relative px-6 py-24 overflow-hidden">
      {/* Large bg number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-bold leading-none hidden md:block"
        style={{ fontSize: "clamp(8rem, 16vw, 13rem)", color: "var(--fg)", opacity: 0.04, letterSpacing: "-0.05em" }}
      >03</span>

      <div className="mx-auto max-w-[1100px]">
        <SectionLabel index="03" label="Projects" />
        <h2 className="mb-12 text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
          Things I&apos;ve made
        </h2>

        {projects.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--color-muted, #6b7280)" }}>
            Projects are loading… make sure the backend is running on{" "}
            <code className="rounded bg-[var(--border)] px-1 py-0.5 text-xs">http://localhost:8000</code>
          </p>
        ) : (
          <ProjectsGrid projects={projects} />
        )}
      </div>
    </section>
  );
}
