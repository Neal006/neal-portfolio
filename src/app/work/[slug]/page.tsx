import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Rv from "@/components/tv/Rv";
import TvFooter from "@/components/tv/TvFooter";
import { featuredProjects } from "@/data/projects";

export const dynamicParams = false;
export const generateStaticParams = () => featuredProjects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = featuredProjects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.tagline } : {};
}

export default async function Work({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = featuredProjects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = featuredProjects[i];
  const prev = featuredProjects[(i - 1 + featuredProjects.length) % featuredProjects.length];
  const next = featuredProjects[(i + 1) % featuredProjects.length];

  return (
    <>
      <main className="page">
        <p className="ui kicker">
          <Rv d={0}>
            Tape {String(i + 1).padStart(3, "0")} / {String(featuredProjects.length).padStart(3, "0")} • {p.category} • {p.year}
          </Rv>
        </p>
        <h1 className="h-xl" style={{ marginBlock: "18px 28px" }}>
          <Rv d={1}>{p.title}</Rv>
        </h1>
        <Rv d={2}>
          <p className="lede">{p.tagline}</p>
        </Rv>

        <div style={{ marginTop: "clamp(40px, 6vw, 96px)" }}>
          {p.metric && (
            <div className="row">
              <span className="k ui">Signal</span>
              <div className="v">
                <div className="metric">{p.metric.value}</div>
                <p className="copy" style={{ marginTop: 10 }}>{p.metric.label}</p>
              </div>
            </div>
          )}
          {p.award && (
            <div className="row">
              <span className="k ui">Award</span>
              <p className="v lede">{p.award}</p>
            </div>
          )}
          <div className="row">
            <span className="k ui">Brief</span>
            <p className="v copy">{p.description}</p>
          </div>
          <div className="row">
            <span className="k ui">Highlights</span>
            <ul className="v bullets">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="row">
            <span className="k ui">Stack</span>
            <ul className="v chips ui" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {p.stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
          </div>
          <div className="row">
            <span className="k ui">Links</span>
            <div className="v ui" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {p.repo && (
                <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Source ↗</a>
              )}
              {p.homepage && (
                <a className="btn" href={p.homepage} target="_blank" rel="noopener noreferrer">Live ↗</a>
              )}
              {!p.repo && !p.homepage && <span className="copy">Private repository. Ask for a walkthrough.</span>}
            </div>
          </div>
          <div className="row ui pager">
            <Link className="ln" href={`/work/${prev.slug}`}>← {prev.title}</Link>
            <Link className="ln" href={`/work/${next.slug}`}>{next.title} →</Link>
          </div>
        </div>
      </main>
      <TvFooter source={p.repo} />
    </>
  );
}
