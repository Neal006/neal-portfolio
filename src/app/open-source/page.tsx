import type { Metadata } from "next";
import Rv from "@/components/tv/Rv";
import Tuner from "@/components/tv/Tuner";
import TvFooter from "@/components/tv/TvFooter";
import { ossHighlights, personal } from "@/data/profile";
import { getGithubData } from "@/lib/github";
import { GITHUB_LOGIN, HIDDEN_ORGS } from "@/lib/github/config";
import { summarizeOpenSource } from "@/lib/github/stats";

export const metadata: Metadata = {
  title: "Open source",
  description: `${personal.name}: merged contributions to PyTorch, Google DeepMind, Hugging Face, OpenCV and more, tuned in like radio stations.`,
};

/** Re-render with fresh GitHub data at most every 6 hours. */
export const revalidate = 21600;

export default async function OpenSource() {
  const gh = await getGithubData();
  const excluded = [GITHUB_LOGIN, ...HIDDEN_ORGS];
  const oss = summarizeOpenSource(gh.pullRequests, excluded);
  const orgs = oss.orgs.filter((o) => o.merged > 0).length;

  return (
    <>
      <main className="page">
        <p className="ui kicker">
          <Rv d={0}>Channel 03 • Open source</Rv>
        </p>
        <h1 className="h-lg">
          <Rv d={1}>Tune in</Rv>
        </h1>
        <p className="copy" style={{ margin: "16px 0 clamp(28px, 4vw, 56px)" }}>
          Each upstream project is a station on the dial. Drag the needle (or use the arrow keys) and land on one to bring it in.
        </p>
        <Tuner stations={ossHighlights} merged={oss.merged} orgs={orgs} />
        <p className="ui" style={{ marginTop: 40 }}>
          <a className="ln" href={personal.githubUrl} target="_blank" rel="noopener noreferrer">
            Every PR on github.com/{personal.github} ↗
          </a>
        </p>
      </main>
      <TvFooter />
    </>
  );
}
