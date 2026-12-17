"use client";
import { useSyncExternalStore } from "react";
import { personal } from "@/data/profile";
import Rv from "./Rv";

const clockFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: personal.timezone });
const subClock = (cb: () => void) => {
  const id = setInterval(cb, 10_000);
  return () => clearInterval(id);
};

function Clock() {
  const t = useSyncExternalStore(subClock, () => clockFmt.format(new Date()), () => "--:--");
  return (
    <>
      {t} <span style={{ color: "var(--mute)" }}>IST</span>
    </>
  );
}

const subBw = (cb: () => void) => {
  window.addEventListener("nd-bw", cb);
  return () => window.removeEventListener("nd-bw", cb);
};

function BwToggle() {
  const on = useSyncExternalStore(subBw, () => document.documentElement.hasAttribute("data-bw"), () => false);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className="ln"
      onClick={() => {
        const next = !on;
        document.documentElement.toggleAttribute("data-bw", next);
        try {
          localStorage.setItem("nd-bw", next ? "1" : "0");
        } catch {}
        window.dispatchEvent(new Event("nd-bw"));
      }}
    >
      B&amp;W <span aria-hidden="true">[{on ? "ON" : "OFF"}]</span>
    </button>
  );
}

export default function TvFooter({ source }: { source?: string | null }) {
  const host = source?.replace(/^https?:\/\/(www\.)?/, "");
  return (
    <footer className="foot ui">
      <Rv d={9} className="foot-time">
        <Clock />
      </Rv>
      <Rv d={9} className="foot-bw">
        <BwToggle />
      </Rv>
      {/* undefined: page has no source. null: the project's repo is private. */}
      {source !== undefined && (
        <Rv d={10} className="foot-src">
          <span>
            Source:{" "}
            {source ? (
              <a className="ln" href={source} target="_blank" rel="noopener noreferrer">
                {host}
              </a>
            ) : (
              "Private"
            )}
          </span>
        </Rv>
      )}
      <Rv d={11} className="foot-mail">
        <a className="ln" href={`mailto:${personal.email}`}>
          Email
        </a>
      </Rv>
    </footer>
  );
}
