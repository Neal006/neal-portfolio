import type { Metadata } from "next";
import Rv from "@/components/tv/Rv";
import TvFooter from "@/components/tv/TvFooter";
import Vcr, { type Reel } from "@/components/tv/Vcr";
import { experience, leadership, personal } from "@/data/profile";
import { parsePeriod } from "@/lib/timeline";

export const metadata: Metadata = {
  title: "Experience",
  description: `${personal.name}: internships, team roles and leadership.`,
};

const STRIPES = ["#ff5a1f", "#f2c230", "#3fb6a8", "#6b8cff", "#e05a9a", "#9bd04a"];

export default function Experience() {
  const now = new Date();
  const reels: Reel[] = [
    ...experience.map((r) => ({
      id: r.company.toLowerCase().replace(/\W+/g, "-"),
      company: r.company,
      role: r.role,
      period: r.period,
      location: r.location,
      current: r.current,
      points: r.points,
      stack: r.stack,
    })),
    {
      id: "nirma-acm",
      company: "Nirma ACM",
      role: `${leadership.role}, ${leadership.org}`,
      period: leadership.period,
      location: "Ahmedabad · Student chapter (completed)",
      points: [leadership.summary],
      stack: [],
    },
  ]
    .map((r) => ({ ...r, start: parsePeriod(r.period, now).start }))
    .sort((a, b) => a.start - b.start)
    .map((r, i) => ({ ...r, color: STRIPES[i % STRIPES.length] }));

  return (
    <>
      <main className="fit">
        <h1 className="ui kicker">
          <Rv d={0}>Channel 02 • Experience</Rv>
        </h1>
        <Vcr reels={reels} />
      </main>
      <TvFooter />
    </>
  );
}
