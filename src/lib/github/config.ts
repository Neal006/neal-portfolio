export const GITHUB_LOGIN = "Neal006";
/** How often the live GitHub data is re-fetched in production (seconds). */
export const GITHUB_REVALIDATE_SECONDS = 6 * 60 * 60;

/** Pretty names for GitHub orgs; unknown logins render as-is. */
export const ORG_NAMES: Record<string, string> = {
  "google-deepmind": "Google DeepMind",
  "google-parfait": "Google Parfait",
  "google-gemini": "Google Gemini",
  huggingface: "Hugging Face",
  Submitty: "Submitty (RPI)",
  opencv: "OpenCV",
  anthropics: "Anthropic",
  cloudflare: "Cloudflare",
  "curriculo-tech": "Curriculo",
  "agentscope-ai": "AgentScope (Alibaba)",
  "langchain-ai": "LangChain",
  "xai-org": "xAI",
  nasa: "NASA",
  "Project-HAMi": "Project HAMi (CNCF)",
  bcherny: "json-schema-to-typescript",
  "trh-ds": "HelioOps team",
  "Priyanshu-byte-coder": "Priyanshu-byte-coder",
};

export const orgName = (login: string): string => ORG_NAMES[login] ?? login;

/** Orgs left out of the open-source section (PR timeline, leaderboard, counts). */
export const HIDDEN_ORGS: readonly string[] = [
  "Priyanshu-byte-coder",
  "Mitanshp5",
  "trh-ds",
  "curriculo-tech",
  "langchain-ai",
  "Project-HAMi",
  "bcherny",
  "xai-org",
  "nasa",
  // own / team orgs, not upstream work
  "OpenRivet",
  "Mosaic-Labs-in",
  "Doyen-Labs",
  "alarcritty",
];
