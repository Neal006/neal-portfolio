import type { Metadata } from "next";
import Image from "next/image";
import Rv from "@/components/tv/Rv";
import Teletext, { type TtPage } from "@/components/tv/Teletext";
import TvFooter from "@/components/tv/TvFooter";
import { H, L } from "@/components/tv/tt";
import { achievements, education, leadership, personal, publication, skills } from "@/data/profile";

export const metadata: Metadata = {
  title: "Profile",
  description: `${personal.name}: ${personal.pitch}`,
};

/* The publication is not an award: it has page 103 to itself. */
const awards = achievements.filter((a) => a.title !== "Published author");

const pages: TtPage[] = [
  {
    no: 100,
    title: "About",
    key: "red",
    content: (
      <>
        <H i={0}>{personal.name.toUpperCase()}</H>
        <Image
          className="tt-img"
          src="/images/neal-teletext.png"
          alt={`Teletext-style portrait of ${personal.name}`}
          width={56}
          height={64}
          unoptimized
          priority
        />
        <L i={1} c="y">{personal.role}</L>
        <L i={2} c="c">{personal.location}</L>
        <L i={3}>{personal.pitch}</L>
        <L i={4} c="g">NOW</L>
        <L i={5}>{personal.status}</L>
        <L i={6} c="m">MORE</L>
        <L i={7}>101 school | 102 awards | 103 paper | 104 toolkit</L>
      </>
    ),
  },
  {
    no: 101,
    title: "School",
    key: "green",
    content: (
      <>
        <H i={0} c="g">EDUCATION</H>
        <L i={1} c="y">{education.school}</L>
        <L i={2}>{education.degree}</L>
        <L i={3} c="c">{education.period} | {education.location}</L>
        <L i={4}>{education.detail}</L>
        <H i={6} c="m">LEADERSHIP</H>
        <L i={7} c="y">{leadership.role}</L>
        <L i={8}>{leadership.org}</L>
        <L i={9} c="c">{leadership.period} (completed)</L>
        <L i={10}>{leadership.summary}</L>
      </>
    ),
  },
  {
    no: 102,
    title: "Awards",
    key: "yellow",
    content: (
      <>
        <H i={0} c="y">AWARDS</H>
        {awards.flatMap((a, k) => [
          <L key={`${a.title}-t`} i={1 + k * 3} c="y">{a.title}</L>,
          <L key={`${a.title}-e`} i={2 + k * 3}>{a.event}</L>,
          <L key={`${a.title}-d`} i={3 + k * 3} c="c">{a.detail}</L>,
        ])}
      </>
    ),
  },
  {
    no: 103,
    title: "Paper",
    key: "cyan",
    content: (
      <>
        <H i={0} c="r">PUBLISHED</H>
        <L i={1} c="y">{publication.title}</L>
        <L i={2}>{publication.venue}</L>
        <L i={3} c="c">{publication.meta}</L>
        <L i={4}>{publication.summary}</L>
        {publication.stats.map((x, k) => (
          <L key={x.label} i={5 + k} c="g">{x.value} {x.label}</L>
        ))}
        <L i={8} c="c">
          <a href={publication.url} target="_blank" rel="noopener noreferrer">Read the paper</a>
        </L>
      </>
    ),
  },
  {
    no: 104,
    title: "Toolkit",
    key: "magenta",
    content: (
      <>
        <H i={0} c="c">TOOLKIT</H>
        {/* one block per group so a column break never strands a heading */}
        {skills.map((g, k) => (
          <div key={g.group} style={{ breakInside: "avoid" }}>
            <L i={1 + k * 2} c={(["y", "g", "m", "c", "r"] as const)[k % 5]}>{g.group.toUpperCase()}</L>
            <L i={2 + k * 2}>{g.items.join(" · ")}</L>
          </div>
        ))}
      </>
    ),
  },
];

export default function Profile() {
  return (
    <>
      <main className="fit">
        <h1 className="ui kicker">
          <Rv d={0}>Channel 01 • Profile</Rv>
        </h1>
        <Teletext pages={pages} />
      </main>
      <TvFooter />
    </>
  );
}
