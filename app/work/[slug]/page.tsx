import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/work";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.summary, alternates: { canonical: `/work/${slug}` } } : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <article>
      <section className="section">
        <div className="wrap">
          <div className="head"><h1>{project.name}</h1><p className="lede">{project.summary}</p></div>
          {project.shots && (
            <div className="shots" tabIndex={0} role="region" aria-label={`${project.name} screens`}>
              {project.shots.map(([file, alt], i) => <Image key={file} src={`/work/diaspora-${file}.jpg`} alt={alt} width={640} height={1360} sizes="15rem" priority={i < 2} />)}
            </div>
          )}
          <div className="split wide-left">
            <div className="prose">
              <h2>The need</h2><p>{project.need}</p>
              <h2>What we built</h2><ul>{project.built.map((b) => <li key={b}>{b}</li>)}</ul>
              <h2>What we learned</h2><p>{project.lesson}</p>
            </div>
            <div className="stack" style={{ justifyItems: "stretch" }}>
              <dl className="facts">{project.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              {project.links?.map(([href, label]) => <a key={href} href={href} rel="noopener">{label}</a>)}
              <Link href={project.related[0]}>Related service: {project.related[1]}</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap stack"><p>Next project</p><h2><Link href={`/work/${next.slug}`}>{next.name}</Link></h2><p>{next.summary}</p></div>
      </section>
    </article>
  );
}
