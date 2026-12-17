import type { Metadata } from "next";
import Image from "next/image";
import Rv from "@/components/tv/Rv";
import TvFooter from "@/components/tv/TvFooter";
import { achievements, education, experience, leadership, ossHighlights, personal, publication, skills } from "@/data/profile";

export const metadata: Metadata = {
  title: "Profile",
  description: `${personal.name}: ${personal.pitch}`,
};

const Section = ({ id, label, children }: { id?: string; label: string; children: React.ReactNode }) => (
  <section id={id} style={{ marginTop: "clamp(56px, 8vw, 128px)", scrollMarginTop: 90 }}>
    <h2 className="ui kicker" style={{ marginBottom: 18, fontWeight: 400 }}>{label}</h2>
    {children}
  </section>
);

export default function Profile() {
  return (
    <>
      <main className="page">
        <p className="ui kicker"><Rv d={0}>{personal.role} • {personal.location}</Rv></p>
        <h1 className="h-xl" style={{ marginBlock: "18px 28px" }}><Rv d={1}>{personal.name}</Rv></h1>
        <Rv d={2}>
          <p className="lede">{personal.pitch}</p>
        </Rv>
        <p className="copy" style={{ marginTop: 24 }}>
          Currently {personal.status}. Studying {education.degree} at {education.school} ({education.period}), {education.detail}.
        </p>
        <Image
          src={personal.photo}
          alt={`Portrait of ${personal.name}`}
          width={600}
          height={800}
          priority
          style={{ marginTop: 40, width: "min(320px, 70vw)", height: "auto", filter: "grayscale(1) contrast(1.1)" }}
        />

        <Section label="Experience">
          {experience.map((r) => (
            <div className="row" key={`${r.company}-${r.period}`}>
              <span className="k ui">{r.period}</span>
              <div className="v">
                <p className="lede" style={{ marginBottom: 6 }}>{r.company}</p>
                <p className="ui kicker" style={{ marginBottom: 16 }}>{r.role} • {r.location}</p>
                <ul className="bullets">{r.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <ul className="chips ui" style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}>
                  {r.stack.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </Section>

        <Section id="open-source" label="Open source">
          {ossHighlights.map((o) => (
            <div className="row" key={`${o.org}-${o.project}`}>
              <span className="k ui">{o.org}</span>
              <div className="v">
                <p className="lede" style={{ marginBottom: 10 }}>{o.project}</p>
                <p className="copy">{o.summary}</p>
                <p className="ui" style={{ marginTop: 12, display: "flex", gap: 14, flexWrap: "wrap" }}>
                  {o.prs.map((p) => (
                    <a key={p.number} className="ln" href={p.url} target="_blank" rel="noopener noreferrer">#{p.number} ↗</a>
                  ))}
                </p>
              </div>
            </div>
          ))}
          <div className="row">
            <span className="k ui">All activity</span>
            <p className="v ui"><a className="ln" href={personal.githubUrl} target="_blank" rel="noopener noreferrer">github.com/{personal.github} ↗</a></p>
          </div>
        </Section>

        <Section label="Recognition">
          {achievements.map((a) => (
            <div className="row" key={a.title}>
              <span className="k ui">{a.event}</span>
              <div className="v"><p className="lede">{a.title}</p><p className="copy">{a.detail}</p></div>
            </div>
          ))}
          <div className="row">
            <span className="k ui">{publication.venue}</span>
            <div className="v">
              <p className="lede"><a href={publication.url} target="_blank" rel="noopener noreferrer">{publication.title} ↗</a></p>
              <p className="copy">{publication.summary} {publication.meta}.</p>
            </div>
          </div>
          <div className="row">
            <span className="k ui">{leadership.period}</span>
            <div className="v"><p className="lede">{leadership.role}, {leadership.org}</p><p className="copy">{leadership.summary}</p></div>
          </div>
        </Section>

        <Section label="Toolkit">
          {skills.map((g) => (
            <div className="row" key={g.group}>
              <span className="k ui">{g.group}</span>
              <ul className="v chips ui" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </div>
          ))}
        </Section>

        <Section id="contact" label="Contact">
          <p className="h-xl" style={{ fontSize: "clamp(32px, 6vw, 96px)" }}>
            <a href={`mailto:${personal.email}`} style={{ overflowWrap: "anywhere" }}>{personal.email}</a>
          </p>
          <p className="ui" style={{ marginTop: 28, display: "flex", gap: 20, flexWrap: "wrap" }}>
            <a className="ln" href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="ln" href={personal.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="ln" href={personal.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          </p>
        </Section>
      </main>
      <TvFooter />
    </>
  );
}
