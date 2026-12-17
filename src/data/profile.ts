/* Resume content (public/proofs/Neal_Daftary_Resume.pdf, Oct 2026), updated Dec 2026 from LinkedIn. */
import type { OssHighlight, Role } from "./types";

export const personal = {
  name: "Neal Daftary",
  first: "Neal",
  last: "Daftary",
  role: "Software & AI Engineer",
  location: "Ahmedabad, India",
  timezone: "Asia/Kolkata",
  status: "AI SWE Intern @ Valencia Nutrition",
  pitch:
    "I build AI products end to end, from the model to the Kubernetes cluster, and fix the open-source libraries they run on.",
  email: "nealdaftary0405@gmail.com",
  github: "Neal006",
  githubUrl: "https://github.com/Neal006",
  linkedinUrl: "https://www.linkedin.com/in/neal-daftary-45743731a/",
  resume: "/proofs/Neal_Daftary_Resume.pdf",
  site: "https://neal-daftary.vercel.app",
  photo: "/images/neal.jpg",
  photoFace: "/images/neal-face.jpg",
};

export const education = {
  school: "Nirma University",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  period: "2024 – 2028",
  detail: "CGPA 7.7 (through 4th semester)",
  location: "Ahmedabad, India",
};

export const experience: Role[] = [
  {
    company: "Valencia Nutrition",
    role: "AI SWE Intern",
    period: "Dec 2026 – Present",
    location: "Mumbai · On-site",
    current: true,
    points: [
      "VNLS: built a deterministic, rule-based decision system spanning 4 engines (design, deployment, monitoring, reporting), backed by 57 backend tests.",
      "Modelled policy as pure functions with constraint validation, state-machine workflows and gating logic; versioned snapshots trace every reported figure to its source records.",
      "VAFFF: architected bare-metal C11 firmware for STM32 with a 1 kHz control loop, reaching 0.05° peak tracking error in simulation with O(1) work per 1 ms cycle.",
      "Added finite state machines, closed-loop feedback and fail-safe fault handling on a hardware-independent core verified by 10 host-based tests.",
    ],
    stack: ["Python", "C11", "STM32", "State machines", "Embedded"],
  },
  {
    company: "Team CON-SOL-E",
    role: "AI Engineer, Core Team (since Oct 2026) · ML Engineer, Team B",
    period: "Dec 2025 – Present",
    location: "Ahmedabad · On-site",
    current: true,
    points: [
      "Built a multi-defect segmentation system for car doors (scratch, pinhole, dust, rundown, environmental contamination), reaching 0.9444 mean Dice.",
      "Compared DINOv2 + custom FPN U-Net decoder, DINO + XGBoost + Mask R-CNN/SAM, and YOLO + SAM architectures.",
      "Collected a 3-door dataset on SpectraScan's XYZ gantry system and annotated it.",
      "Built an orange-peel surface-defect detector with classical image processing, and an Optuna-tuned calibration method that measures hole diameter.",
    ],
    stack: ["PyTorch", "DINOv2", "SAM", "YOLO", "XGBoost", "OpenCV", "Optuna"],
  },
  {
    company: "Curriculo",
    role: "Software Engineering Intern",
    period: "Aug 2026 – Oct 2026",
    location: "Remote",
    url: "https://curriculo.me/",
    points: [
      "Built real-time notifications that merge 5 event sources into a single SQL query.",
      "Translated job pages into 200 locales via NLLB + caching, cutting 30–60 DB lookups per page to 1.",
      "Shipped the curriculo.me redesign in 8 languages on Cloudflare Pages, preserving SEO with 12 URL redirects.",
      "Deployed to AWS (EC2, RDS, S3) through CI/CD and closed a cross-tenant data leak in the Gmail integration.",
    ],
    stack: ["NestJS", "PostgreSQL", "Next.js", "AWS", "Cloudflare", "NLLB"],
  },
  {
    company: "MZHubtech",
    role: "Software Engineering Intern",
    period: "Oct 2025 – Dec 2025",
    location: "Remote",
    url: "https://www.mzhub.in/",
    points: [
      "Deployed a Next.js 14 SSR app on Azure App Service via GitHub Actions CI/CD.",
      "Wired the frontend to Azure Cosmos DB and SendGrid SMTP for serverless contact automation.",
    ],
    stack: ["Next.js", "Azure", "Cosmos DB", "SendGrid", "GitHub Actions"],
  },
  {
    company: "8xSports",
    role: "AI Engineering Intern",
    period: "Jun 2025 – Sep 2025",
    location: "Remote",
    url: "https://www.8xsports.in/",
    points: [
      "Built a visual search engine that finds similar jerseys across a 15,000+ image catalogue.",
      "Cropped jerseys with YOLOv8 and matched DINO feature vectors, GPU-accelerated with CUDA.",
      "Earned a Letter of Recommendation for high-impact execution.",
    ],
    stack: ["YOLOv8", "DINOv2", "FAISS", "CUDA", "PyTorch"],
  },
];

export const LOR_URL =
  "https://www.dropbox.com/scl/fi/ik5xc58n8yzocu64c5c1p/neal_LOR.pdf?rlkey=ipvts289b7fvf11akny1ywerf&st=33ay7dnd&dl=0";

const prs = (repo: string, nums: number[]) =>
  nums.map((n) => ({ number: n, url: `https://github.com/${repo}/pull/${n}` }));

/** Hand-written context for the headline upstream contributions. */
export const ossHighlights: OssHighlight[] = [
  {
    org: "Meta",
    project: "PyTorch",
    summary:
      "Landed on main: fixed the Tensor.size, Tensor.permute and torch.permute signatures in get_testing_overrides so inspect.signature matches the docs, with a regression test.",
    prs: prs("pytorch/pytorch", [204277]),
  },
  {
    org: "Rensselaer (RPI)",
    project: "Submitty",
    summary:
      "Fixed arrow keys in TA grading text boxes: they now move the cursor instead of jumping cells, reusing the existing typing mode, with two Cypress tests that fail on main.",
    prs: prs("Submitty/Submitty", [13792]),
  },
  {
    org: "Google DeepMind",
    project: "JAX Privacy",
    summary:
      "Migrated 9 modules off chex to optax.ArrayTree / jax.typing, raised the jax/jaxlib floor, and fixed CI type-checks and docs.",
    prs: prs("google-parfait/jax_privacy", [301, 304, 316, 321, 333]),
  },
  {
    org: "Google DeepMind",
    project: "MuJoCo",
    summary:
      "Made flexcomp meshes in included models resolve against meshdir, as <mesh> does, fixing a load failure open since issue #1834.",
    prs: prs("google-deepmind/mujoco", [3899]),
  },
  {
    org: "Google",
    project: "Gemini CLI",
    summary:
      "Moved error reports, which hold the full chat history, out of the world-readable system temp dir into a 0700 user directory, with 7-day cleanup.",
    prs: prs("google-gemini/gemini-cli", [30088]),
  },
  {
    org: "Hugging Face",
    project: "Transformers",
    summary: "Reported (issue #47710) and fixed an ImportError that broke model exporters on torch < 2.8 in a 150k★ repo.",
    prs: prs("huggingface/transformers", [47711]),
  },
  {
    org: "Google DeepMind",
    project: "TORAX",
    summary:
      "Rebuilt the Plotly animation slider: 2.5× faster render and a 76% smaller payload, closing an issue open since 2024.",
    prs: prs("google-deepmind/torax", [2318]),
  },
  {
    org: "OpenCV",
    project: "OpenCV",
    summary:
      "Made 4 functions (SIFT, inpaint, matchTemplate, findTransformECC) accept boolean masks by relaxing outdated type checks.",
    prs: prs("opencv/opencv", [29676, 29677, 29679, 29681]),
  },
  {
    org: "Alibaba",
    project: "AgentScope",
    summary:
      "Filled in the empty on_acting middleware test suite: 5 tests covering short-circuiting, onion-chain order, background-task safety and the tool/agent-state boundary.",
    prs: prs("agentscope-ai/agentscope", [1760]),
  },
  {
    org: "Anthropic",
    project: "Claude Code Action",
    summary: "Restored tool-result text dropped from job summaries and fixed bot-actor comment filters.",
    prs: prs("anthropics/claude-code-action", [1616, 1619]),
  },
  {
    org: "Cloudflare",
    project: "workers-sdk",
    summary: "Stopped a crash on malformed SSH config values with proper validation and clear errors.",
    prs: prs("cloudflare/workers-sdk", [15088]),
  },
];

export const publication = {
  venue: "IEEE Sensors Letters",
  meta: "SCI Q3 · IF 2.2 · Jan 2026",
  title: "CatBoost Anomaly Detection in Robotic Arms",
  summary:
    "A CatBoost anomaly detector for industrial robotic-arm faults, outperforming SVM, Logistic Regression, Naive Bayes and QDA baselines.",
  url: "https://ieeexplore.ieee.org/document/11359621/",
  stats: [
    { value: "97.20%", label: "Accuracy" },
    { value: "0.9718", label: "F1-score" },
    { value: "4", label: "Baselines beaten" },
  ],
};

export const achievements = [
  {
    title: "Winner, Aubergine Track",
    event: "HACKaMINeD National Hackathon 2026",
    detail: "Top 5 nationally among 2,300+ participants",
  },
  {
    title: "National Rank 4",
    event: "Mitsubishi Electric Cup, 6th Edition (2026)",
    detail: "National-level factory automation competition",
  },
  {
    title: "Published author",
    event: "IEEE Sensors Letters (2026)",
    detail: "CatBoost anomaly detection in robotic arms",
  },
  {
    title: "Letter of Recommendation",
    event: "8xSports (2025)",
    detail: "For high-impact computer vision work",
  },
];

export const leadership = {
  role: "Student Chairperson",
  org: "Nirma University ACM Student Chapter",
  period: "Sep 2025 – Oct 2026",
  summary:
    "Led a 150+ member tech community; launched Prompt to Prototype, a one-day AI build challenge, and mentorship tracks.",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "SQL", "Rust (learning)"] },
  {
    group: "Full Stack",
    items: ["Next.js", "NestJS", "React", "Prisma", "PostgreSQL", "TanStack Query", "Redis", "BullMQ", "FastAPI", "Node.js", "WebSocket", "REST / SSE"],
  },
  {
    group: "AI / ML",
    items: ["PyTorch", "scikit-learn", "Hugging Face", "OpenCV", "ONNX", "TensorRT", "Optuna", "LangChain", "LangGraph", "LangSmith", "AgentScope", "ChromaDB", "FAISS", "MLflow"],
  },
  {
    group: "Cloud & Ops",
    items: ["AWS (EKS, ECS, S3, CloudFront, RDS)", "Azure", "Docker", "Kubernetes", "Terraform", "Argo CD", "GitHub Actions", "Prometheus", "Grafana", "DVC", "Airflow"],
  },
  {
    group: "Practice",
    items: ["Computer Vision", "RAG", "Agentic AI", "MLOps", "Generative AI", "Prompt Engineering"],
  },
];
