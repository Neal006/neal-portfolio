import type { Metadata } from "next";
import TvFooter from "@/components/tv/TvFooter";

export const metadata: Metadata = {
  title: { default: "Blog", template: "%s | Neal Daftary" },
};

/* The global TV header provides navigation; this only clears it and sets the reading column. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100svh" }}>
      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "10rem 24px 6rem" }}>{children}</main>
      <TvFooter />
    </div>
  );
}
