import { notFound } from "next/navigation";
import Link from "next/link";
import { resume } from "@/data/resume";

export function generateStaticParams() {
  return resume.projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = resume.projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="container-width py-12">
      <Link href="/" className="text-sm text-accent hover:underline">
        ← Back to portfolio
      </Link>
      <article className="mt-6 card p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{project.type}</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">{project.title}</h1>
        <p className="mt-3 text-slate-600">{project.oneLiner}</p>
        <p className="mt-2 text-sm text-slate-500">{project.location} · {project.date}</p>

        {project.caseStudy ? (
          <div className="mt-10 space-y-8">
            <TextSection title="Goal" content={project.caseStudy.goal} />

            <section>
              <h2 className="text-xl font-semibold text-slate-900">Snapshot</h2>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                <Meta label="Banner" value={project.caseStudy.snapshot.banner} />
                <Meta label="Date" value={project.caseStudy.snapshot.date} />
                <Meta label="Time" value={project.caseStudy.snapshot.time} />
                <Meta label="Address" value={project.caseStudy.snapshot.address} />
                <Meta label="Category" value={project.caseStudy.snapshot.category} />
              </dl>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">Observations</h2>
              <ul className="mt-2 space-y-3 text-slate-700">
                {project.caseStudy.observations.map((item) => (
                  <li key={item.label}>
                    <span className="font-medium text-slate-900">{item.label}:</span> {item.detail}
                  </li>
                ))}
              </ul>
            </section>

            <TextSection title="Insight" content={project.caseStudy.insight} />

            <section>
              <h2 className="text-xl font-semibold text-slate-900">Recommendation</h2>
              <p className="mt-2 text-slate-700"><span className="font-medium text-slate-900">{project.caseStudy.recommendation.title}:</span> {project.caseStudy.recommendation.concept}</p>
              <p className="mt-2 text-slate-700"><span className="font-medium text-slate-900">Placement:</span> {project.caseStudy.recommendation.placement}</p>
              <ListSection title="Build Specs" items={project.caseStudy.recommendation.buildSpecs} />
              <ListSection title="Merchandising Plan" items={project.caseStudy.recommendation.merchandisingPlan} />
            </section>

            <ListSection title="Success Metrics" items={project.caseStudy.successMetrics} />
            <ListSection title="Deliverables" items={project.caseStudy.deliverables} />
          </div>
        ) : (
          <p className="mt-8 rounded-xl bg-slate-100 p-4 text-slate-600">Detailed case study will be published soon.</p>
        )}
      </article>
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-700">{value}</dd>
    </div>
  );
}

function TextSection({ title, content }: { title: string; content: string }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-slate-700">{content}</p>
    </section>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-4">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
