import type { Metadata } from "next";
import Remote, { type Channel } from "@/components/tv/Remote";
import Rv from "@/components/tv/Rv";
import TvFooter from "@/components/tv/TvFooter";
import { personal } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${personal.name}: email, LinkedIn, GitHub and résumé.`,
};

const channels: Channel[] = [
  { name: "Email", target: personal.email, href: `mailto:${personal.email}` },
  { name: "LinkedIn", target: personal.linkedinUrl.replace(/^https:\/\/(www\.)?|\/$/g, ""), href: personal.linkedinUrl, external: true },
  { name: "GitHub", target: `github.com/${personal.github}`, href: personal.githubUrl, external: true },
  { name: "Résumé", target: "Neal_Daftary_Resume.pdf", href: personal.resume, external: true },
];

export default function Contact() {
  return (
    <>
      <main className="page">
        <p className="ui kicker">
          <Rv d={0}>Channel 04 • Contact</Rv>
        </p>
        <h1 className="h-lg">
          <Rv d={1}>Change the channel</Rv>
        </h1>
        <p className="copy" style={{ margin: "16px 0 clamp(28px, 4vw, 56px)" }}>
          Pick a channel on the remote, then press OK to open it.
        </p>
        <Remote channels={channels} email={personal.email} />
      </main>
      <TvFooter />
    </>
  );
}
