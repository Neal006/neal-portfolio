import Deck, { type Tape } from "@/components/tv/Deck";
import { featuredProjects } from "@/data/projects";

/** Label stripe colours, cycled per tape. */
const STRIPES = ["#ff5a1f", "#f2c230", "#3fb6a8", "#6b8cff", "#e05a9a", "#9bd04a"];

export default function Page() {
  const tapes: Tape[] = featuredProjects.map((p, i) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    category: p.category,
    year: p.year,
    repo: p.repo,
    color: STRIPES[i % STRIPES.length],
  }));
  return <Deck tapes={tapes} />;
}
