import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { resume } from "@/data/resume";

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Contact", "contact"]
] as const;

export default function HomePage() {
  const featuredIds = new Set(resume.featuredProjects);
  const featuredProjects = resume.projects.filter((project) => featuredIds.has(project.id));
  const otherProjects = resume.projects.filter((project) => !featuredIds.has(project.id));

  return (
    <main className="pb-16">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="container-width flex items-center justify-between py-4">
          <p className="text-sm font-semibold tracking-wide text-slate-900">{resume.basics.name}</p>
          <ul className="hidden gap-4 text-sm text-slate-600 md:flex">
            {navItems.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-slate-900">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="container-width py-16 md:py-24">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{resume.basics.headline}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-base md:text-6xl">{resume.basics.name}</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">{resume.summary}</p>
        <p className="mt-2 text-sm text-slate-500">{resume.basics.location}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white" href={`mailto:${resume.basics.email}`}>
            Email
          </a>
          <a className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700" href={resume.basics.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700" href={resume.basics.resumePdfUrl}>
            Download Resume
          </a>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="card p-6 text-slate-700">{resume.summary}</div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 md:grid-cols-2">
          {resume.skillGroups.map((group) => (
            <article key={group.title} className="card p-6">
              <h3 className="font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Featured Projects" subtitle="Deep dives and selected work.">
        <div className="grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
        </div>
      </Section>

      <Section title="Other Projects">
        <div className="grid gap-4 md:grid-cols-2">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-4">
          {resume.experience.map((item) => (
            <article key={`${item.company}-${item.start}`} className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{item.role} · {item.company}</h3>
                <p className="text-sm text-slate-500">{item.start} - {item.end}</p>
              </div>
              <p className="mt-1 text-sm text-slate-500">{item.location}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {item.bullets.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="grid gap-4 md:grid-cols-2">
          {resume.education.map((edu) => (
            <article key={edu.school} className="card p-6">
              <h3 className="font-semibold text-slate-900">{edu.school}</h3>
              <p className="text-slate-600">{edu.program}</p>
              <p className="text-sm text-slate-500">{edu.location}</p>
              <p className="text-sm text-slate-500">{edu.end}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul className="card space-y-2 p-6 text-slate-700">
          {resume.certifications.map((cert) => <li key={cert.title}>• {cert.title}</li>)}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-slate-900">Let’s connect.</h3>
          <p className="mt-2 text-slate-600">Open to internships, marketing projects, and collaborative opportunities.</p>
          <div className="mt-4 flex gap-4 text-sm font-medium">
            <Link href={`mailto:${resume.basics.email}`} className="text-accent hover:underline">Email</Link>
            <Link href={resume.basics.linkedinUrl} className="text-accent hover:underline">LinkedIn</Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
