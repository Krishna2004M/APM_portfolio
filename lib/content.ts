/** Single source of truth for portfolio content. Every claim here comes from the CV or existing case studies. */

export const profile = {
  name: "M Krishna",
  role: "Associate Product Manager",
  location: "Bangalore, India",
  timezone: "Asia/Kolkata",
  email: "krishbabu2004@gmail.com",
  linkedin: "https://linkedin.com/in/m-krishna-krishna",
  github: "https://github.com/Krishna2004M",
  cv: "/M%20Krishna%20APM%20CV.pdf",
  cvFile: "M Krishna APM CV.pdf",
  openTo: "APM, Product Analyst and AI PM roles",
}

export const playStoreUrl = "https://play.google.com/store/apps/details?id=com.emoline.app&hl=en"

export type Metric = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string; note: string }

export const metrics: Metric[] = [
  { value: 2, label: "Products live", note: "Emoline on Google Play, Clearance on the web" },
  { value: 150, prefix: "~", label: "Selected of 7,000+", note: "Google Adversarial Nibbler, AI red-teaming" },
  { value: 91.5, suffix: "%", decimals: 1, label: "Model accuracy", note: "Published NLP research, LSTM, 3 languages" },
  { value: 1, label: "Provisional patent", note: "AI brain-tumour detection and clinical reports" },
]

export type Project = {
  slug: string
  title: string
  kicker: string
  status: string
  live?: boolean
  year?: string
  summary: string
  problem: string
  decision: string
  outcome: string
  tags: string[]
  links: { label: string; href: string }[]
  image?: string
}

export const projects: Project[] = [
  {
    slug: "emoline",
    title: "Emoline",
    kicker: "Consumer app · 0 → 1",
    status: "Live on Google Play",
    live: true,
    year: "Aug 2026",
    summary: "A journaling app built on one emotion and one sentence a day. Taken from PRD to a public Google Play launch.",
    problem: "Traditional journaling asks too much from people at the exact moment they are trying to build a habit.",
    decision: "Scoped V1 to one mood plus one sentence. Kept AI chat and PDF export out to isolate the behaviour being tested.",
    outcome: "15-day closed test with 12 testers, public launch, PostHog tracking for activation and D1/D7/D30 retention, then a post-launch update.",
    tags: ["PRD", "MVP scoping", "Closed testing", "PostHog", "Retention"],
    links: [
      { label: "Read the case study", href: "/case-study" },
      { label: "Google Play", href: playStoreUrl },
    ],
    image: "/emoline/emoline-03-daily-entry.png",
  },
  {
    slug: "clearance",
    title: "Clearance",
    kicker: "Developer tool · AI agents",
    status: "Live",
    live: true,
    year: "Nov 2026",
    summary: "OAuth approval guides for AI-agent builders: timelines, blockers, and which steps need a human, for Gmail, Slack, Shopify, HubSpot and more.",
    problem: "Agent builders underestimate OAuth review gates and provider wait times, so integration launch plans are hard to trust.",
    decision: "A Research → Test → Write → Score pipeline where the LLM must cite a source for every fact and each claim is labelled tested, sourced or inferred.",
    outcome: "12-guide library plus on-demand guides in about 2 minutes, with link-checked sources and deterministic OAuth probes.",
    tags: ["AI workflow", "Evidence quality", "Integrations"],
    links: [
      { label: "Open the product", href: "https://clearance-sigma-nine.vercel.app/" },
      { label: "Source", href: "https://github.com/krishna2004-coder/clearance" },
    ],
  },
  {
    slug: "superkalam",
    title: "SuperKalam Reattempt",
    kicker: "EdTech · Discovery",
    status: "Prototype",
    summary: "A retry loop for UPSC answer practice, so learners can act on AI feedback and see whether their answer improved.",
    problem: "Learners got detailed AI evaluation, but no loop to apply it, retry the question or compare scores.",
    decision: "Reattempt on the home experience after a low-scoring answer, plus topic filters and predictive question search.",
    outcome: "Three days of product exploration and two aspirant interviews; success signals proposed, not claimed.",
    tags: ["User interviews", "Learning loop", "AI evaluation"],
    links: [{ label: "Open prototype", href: "https://superkalam-reattempt.vercel.app/" }],
  },
  {
    slug: "talentxo",
    title: "TalentXO Leads",
    kicker: "B2B SaaS · Workflow",
    status: "Prototype + PRD",
    summary: "Lead ownership for recruiters sharing one candidate database, so outreach is never duplicated and no lead goes stale.",
    problem: "Multiple talent partners could contact the same candidate while other leads went untouched.",
    decision: "Model a lead as a candidate-job opportunity, not a candidate-wide lock; require job-specific consent before submission.",
    outcome: "End-to-end PRD covering claim expiry, reassignment, duplicates and stalled-lead visibility, plus a clickable prototype.",
    tags: ["PRD", "Business rules", "Lead lifecycle"],
    links: [
      { label: "Open prototype", href: "https://talentxo-leads-prototype.vercel.app/" },
      { label: "Read PRD", href: "/talentxo/TalentXO-Leads-Management-PRD.pdf" },
    ],
  },
]

export type Research = { title: string; kind: string; year: string; detail: string; lesson?: string; tags: string[] }

export const research: Research[] = [
  {
    title: "Brain tumour detection & clinical reports",
    kind: "Provisional patent",
    year: "2025",
    detail: "MONAI U-Net segmentation of MRI/CT scans paired with GenAI radiologist-style draft reports, evaluated with Dice score. The clinician reviews and confirms every report.",
    lesson: "In high-stakes domains the product must build trust and keep a human in the loop. Accuracy alone is not enough.",
    tags: ["MONAI U-Net", "GenAI reports", "Streamlit", "Dice score"],
  },
  {
    title: "Google Adversarial Nibbler",
    kind: "AI safety",
    year: "2025",
    detail: "Selected among ~150 of 7,000+ applicants. Red-teamed text-to-image models to identify safety risks and harmful-output patterns.",
    lesson: "AI products need evaluation and guardrails as first-class features. Judging model output is a core PM skill.",
    tags: ["Red-teaming", "Text-to-image", "Safety evaluation"],
  },
  {
    title: "Code-mixing detection: English, Hindi, Tamil",
    kind: "Published research",
    year: "2024",
    detail: "91.5% accuracy with an LSTM. Presented at an international conference (Dec 2024) and published in GIJET (2025).",
    lesson: "Multilingual users who mix languages are a large, underserved audience, especially for language-learning products.",
    tags: ["LSTM", "TF-IDF", "FastText", "English · Hindi · Tamil"],
  },
  {
    title: "Vision-language narratives at Infosys",
    kind: "AI internship",
    year: "2024",
    detail: "Directed a DETR + GPT-3.5 pipeline that turns images into narratives, iterating on prompt design for output quality.",
    tags: ["DETR", "GPT-3.5", "Hugging Face", "Prompt design"],
  },
]

export type Role = {
  org: string
  role: string
  period: string
  place: string
  current?: boolean
  points: string[]
  tags: string[]
  links?: { label: string; href: string }[]
}

export const experience: Role[] = [
  {
    org: "Airlearn · Unacademy Group",
    role: "Product Operations Intern",
    period: "Nov 2025 – Present",
    place: "Bangalore",
    current: true,
    points: [
      "Own end-to-end delivery of AI-powered language-learning experiences, from initial requirements to in-app publishing.",
      "Ran production and release for a character-writing practice feature: educator coordination, design reviews, integration, QC, publishing.",
      "Primary liaison between internal users and engineering for an AI automation tool; ran UAT and gave final sign-off before rollout.",
      "Own release readiness and go/no-go decisions after reviewing Figma designs, AI-generated content and voiceovers.",
    ],
    tags: ["Release management", "UAT & sign-off", "AI voice quality", "Figma review", "Stakeholders"],
  },
  {
    org: "Emoline",
    role: "Product owner and builder",
    period: "Aug 2026",
    place: "Independent",
    points: [
      "Wrote the PRD, chose React Native, Expo and Supabase, and directed the build.",
      "Ran a 15-day closed test with 12 testers, then launched publicly on Google Play.",
      "Instrumented activation and D1/D7/D30 retention in PostHog and shipped a post-launch update.",
    ],
    tags: ["PRD", "React Native · Expo · Supabase", "PostHog", "Closed testing"],
    links: [
      { label: "Read the case study", href: "/case-study" },
      { label: "Google Play", href: playStoreUrl },
    ],
  },
  {
    org: "Clearance",
    role: "Builder",
    period: "Nov 2026",
    place: "Independent",
    points: [
      "Conceived and shipped OAuth approval guides for AI-agent developers.",
      "Designed a cite-every-fact agent pipeline with tested / sourced / inferred labels on each claim.",
    ],
    tags: ["Agent pipeline", "Evidence labels", "OAuth"],
    links: [
      { label: "Open the product", href: "https://clearance-sigma-nine.vercel.app/" },
      { label: "Source", href: "https://github.com/krishna2004-coder/clearance" },
    ],
  },
  {
    org: "Infosys",
    role: "Artificial Intelligence Intern",
    period: "Mar – Jun 2024",
    place: "Bangalore",
    points: ["Designed and directed a vision-language pipeline (DETR + GPT-3.5) that generates narratives from images."],
    tags: ["DETR", "GPT-3.5", "Prompt design"],
  },
  {
    org: "Lovely Professional University",
    role: "B.Tech, Computer Science & Engineering",
    period: "Graduated Jul 2026",
    place: "India",
    points: [
      "Bachelor of Technology in Computer Science & Engineering, completed July 2026.",
      "Alongside the degree: published NLP research, a provisional patent and the Google Adversarial Nibbler selection.",
    ],
    tags: ["Computer Science & Engineering", "B.Tech"],
  },
  {
    org: "Tamil Nadu Govt. Polytechnic College",
    role: "Diploma, Computer Science & Engineering",
    period: "May 2023",
    place: "Tamil Nadu, India",
    points: ["Diploma in Computer Science & Engineering, completed May 2023 with 88.7%."],
    tags: ["Computer Science & Engineering", "88.7%"],
  },
]

export const principles = [
  { n: "01", title: "Start before the drop-off", body: "I look for the moment someone hesitates and leaves. Nobody files a ticket for that, so I go and find it.", practice: "Emoline: activation defined as first-entry completion" },
  { n: "02", title: "Ship the smallest real test", body: "A good MVP is not the smallest build. It is the smallest thing that can answer whether the behaviour is worth scaling.", practice: "Emoline V1: one mood plus one sentence, nothing more" },
  { n: "03", title: "Evidence next to every claim", body: "Metrics defined before launch, sources cited in AI output, and a clear line between what was tested and what was assumed.", practice: "Clearance: every claim labelled tested, sourced or inferred" },
  { n: "04", title: "Own the release, not just the spec", body: "Design review, QA, UAT and the go/no-go call. A feature is done when it is live and working for the people it was built for.", practice: "Airlearn: I own the go/no-go publishing call" },
]

export const tools = [
  "Figma", "Notion", "PostHog", "SQL", "Google Sheets", "Supabase", "React Native", "Expo",
  "Streamlit", "GitHub", "OpenAI API", "Claude Code", "Hugging Face", "Ollama",
]

export const skills = [
  { group: "Product", items: ["PRDs", "MVP scoping", "Prioritisation", "User journeys", "UX review", "Release management", "UAT & QA"] },
  { group: "AI product", items: ["GenAI & LLMs", "Prompt evaluation", "Red-teaming", "Model-output evaluation", "Workflow automation"] },
  { group: "Analytics", items: ["SQL", "Funnels", "Retention", "Engagement", "Drop-off analysis", "Product metrics"] },
  { group: "Collaboration", items: ["Stakeholder management", "Cross-functional delivery", "Documentation", "Go/no-go calls"] },
]

/** Where each skill was actually used. Only skills with real evidence in the CV are listed. */
export const skillProof: Record<string, string> = {
  PRDs: "Emoline PRD · TalentXO leads PRD",
  "MVP scoping": "Emoline V1: one mood + one sentence",
  Prioritisation: "Cut AI chat and PDF export from Emoline V1",
  "User journeys": "Emoline onboarding → entry → calendar flow",
  "UX review": "Airlearn: Figma designs, AI content, voiceovers",
  "Release management": "Airlearn: requirements to in-app publishing",
  "UAT & QA": "Airlearn: UAT and final sign-off on an AI tool",
  "GenAI & LLMs": "Clearance agent pipeline · Infosys GPT-3.5 work",
  "Prompt evaluation": "Infosys: iterated prompt design for output quality",
  "Red-teaming": "Google Adversarial Nibbler",
  "Model-output evaluation": "Airlearn: AI voice-model quality testing",
  "Workflow automation": "Airlearn: AI automation tool requirements",
  Retention: "Emoline: D1/D7/D30 in PostHog",
  "Product metrics": "Emoline: activation = first-entry completion",
  "Stakeholder management": "Airlearn: educators, design, content, engineering",
  "Cross-functional delivery": "Airlearn: four teams to one release",
  Documentation: "PRDs and improvement requests for engineering",
  "Go/no-go calls": "Airlearn: release readiness decisions",
}

export const emolineSteps = [
  { label: "Problem", title: "Journaling asks too much, too early", body: "Wanting to remember your life and keeping a diary are different things. A blank page creates friction before a habit can form.", image: "/emoline/emoline-01-start.png" },
  { label: "Hypothesis", title: "One mood and one sentence", body: "If reflection takes under a minute, people may record their days more consistently than with long-form entries.", image: "/emoline/emoline-03-daily-entry.png" },
  { label: "Scope", title: "Create history before exporting it", body: "Kept mood, memory, calendar and insights. Cut AI chat, social sharing, gamification and PDF export from V1.", image: "/emoline/emoline-04-calendar.png" },
  { label: "Launch", title: "Closed test, then Google Play", body: "A 15-day closed test with 12 testers, then the first production release on Google Play.", image: "/emoline/emoline-05-memory.png" },
  { label: "Measure", title: "Activation and D1/D7/D30", body: "PostHog tracks first-entry completion and retention. Those signals and user feedback shaped the post-launch update.", image: "/emoline/emoline-06-insights.png" },
]
