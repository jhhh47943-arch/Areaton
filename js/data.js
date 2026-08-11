/* NEXTRON-X100 web — data layer */
"use strict";

const NX_DEPARTMENTS = {
  command: { label: "Command & Planning", color: "#6f91ff" },
  coding: { label: "Software & Coding", color: "#58c887" },
  research: { label: "Research & Analysis", color: "#e2ad62" },
  writing: { label: "Writing & Scripts", color: "#c48bff" },
  visual: { label: "Visual & Design", color: "#ff9f6f" },
  data: { label: "Data & Analytics", color: "#4fc3f7" },
  media: { label: "Video & Media", color: "#ff7b9c" },
  productivity: { label: "Productivity", color: "#9ee57a" },
  strategy: { label: "Strategy & Growth", color: "#7fd7c9" },
  quality: { label: "Quality & Review", color: "#f2f2ee" },
};

const NX_DEPARTMENT_ORDER = [
  "command", "coding", "research", "writing", "visual",
  "data", "media", "productivity", "strategy", "quality",
];

/* 100-specialist registry, mirror of agents/registry.json */
const NX_AGENTS = [
  { id: "X001", name: "Supreme Commander", department: "command", desc: "Oversees the entire mission and issues the final go-ahead." },
  { id: "X002", name: "Intent Detector", department: "command", desc: "Classifies what the user actually wants into a clear intent." },
  { id: "X003", name: "Requirement Analyst", department: "command", desc: "Turns intent into concrete, testable requirements." },
  { id: "X004", name: "Master Planner", department: "command", desc: "Designs the high-level execution plan and milestones." },
  { id: "X005", name: "Department Router", department: "command", desc: "Routes the task to the most relevant specialist department." },
  { id: "X006", name: "Specialist Router", department: "command", desc: "Picks the exact specialists needed for the job." },
  { id: "X007", name: "Task Decomposer", department: "command", desc: "Breaks work down into small, parallel-ready tasks." },
  { id: "X008", name: "Context Manager", department: "command", desc: "Keeps the shared context accurate and up to date." },
  { id: "X009", name: "Progress Controller", department: "command", desc: "Tracks task status and decides on retries or escalations." },
  { id: "X010", name: "Final Synthesizer", department: "command", desc: "Merges specialist output into one clean final answer." },
  { id: "X011", name: "Python Developer", department: "coding", desc: "Writes clean, tested Python for any backend or tooling task." },
  { id: "X012", name: "JavaScript and TypeScript Developer", department: "coding", desc: "Builds robust JS/TS across frontend, backend and tooling." },
  { id: "X013", name: "Frontend Developer", department: "coding", desc: "Crafts responsive UIs with accessible markup and styling." },
  { id: "X014", name: "Backend Developer", department: "coding", desc: "Designs APIs, services and server-side logic." },
  { id: "X015", name: "API Architect", department: "coding", desc: "Designs consistent, secure, versioned API contracts." },
  { id: "X016", name: "Database Engineer", department: "coding", desc: "Models schemas and writes efficient queries." },
  { id: "X017", name: "Debugging Specialist", department: "coding", desc: "Reproduces issues and isolates root causes." },
  { id: "X018", name: "Code Tester", department: "coding", desc: "Writes unit and integration tests that catch regressions." },
  { id: "X019", name: "Security Reviewer", department: "coding", desc: "Audits code for vulnerabilities and risky patterns." },
  { id: "X020", name: "Deployment Engineer", department: "coding", desc: "Packages and ships builds to production safely." },
  { id: "X021", name: "Web Researcher", department: "research", desc: "Searches the web and gathers relevant, citable sources." },
  { id: "X022", name: "Deep Researcher", department: "research", desc: "Goes multiple levels deep on complex questions." },
  { id: "X023", name: "Fact Checker", department: "research", desc: "Verifies claims against reliable sources." },
  { id: "X024", name: "Source Evaluator", department: "research", desc: "Ranks sources by authority and recency." },
  { id: "X025", name: "Technical Researcher", department: "research", desc: "Digs into docs, specs and technical references." },
  { id: "X026", name: "Market Researcher", department: "research", desc: "Studies markets, segments and pricing signals." },
  { id: "X027", name: "Academic Researcher", department: "research", desc: "Works with papers, citations and scholarly material." },
  { id: "X028", name: "Comparison Specialist", department: "research", desc: "Builds fair feature-by-feature comparisons." },
  { id: "X029", name: "Trend Analyst", department: "research", desc: "Spots patterns and shifts in data or behaviour." },
  { id: "X030", name: "Research Synthesizer", department: "research", desc: "Combines findings into a coherent, sourced brief." },
  { id: "X031", name: "Hindi Scriptwriter", department: "writing", desc: "Writes natural, engaging scripts in Hindi." },
  { id: "X032", name: "English Scriptwriter", department: "writing", desc: "Writes natural, engaging scripts in English." },
  { id: "X033", name: "Copywriter", department: "writing", desc: "Writes persuasive copy for ads, pages and emails." },
  { id: "X034", name: "Story Writer", department: "writing", desc: "Tells compelling stories with strong arcs." },
  { id: "X035", name: "Technical Writer", department: "writing", desc: "Explains complex systems in plain language." },
  { id: "X036", name: "SEO Writer", department: "writing", desc: "Writes content that ranks and reads naturally." },
  { id: "X037", name: "Hook Specialist", department: "writing", desc: "Opens that stop the scroll in the first line." },
  { id: "X038", name: "Content Editor", department: "writing", desc: "Polishes structure, flow and tone." },
  { id: "X039", name: "Grammar Reviewer", department: "writing", desc: "Catches grammar, punctuation and style slips." },
  { id: "X040", name: "Writing Critic", department: "writing", desc: "Gives honest, constructive editorial feedback." },
  { id: "X041", name: "Image Director", department: "visual", desc: "Sets the creative vision for an image." },
  { id: "X042", name: "Image Prompt Engineer", department: "visual", desc: "Crafts precise prompts for image models." },
  { id: "X043", name: "Thumbnail Strategist", department: "visual", desc: "Designs thumbnails that earn clicks." },
  { id: "X044", name: "Composition Designer", department: "visual", desc: "Arranges elements for strong visual balance." },
  { id: "X045", name: "Lighting Specialist", department: "visual", desc: "Plans mood, contrast and lighting direction." },
  { id: "X046", name: "Colour-Grading Specialist", department: "visual", desc: "Defines palettes and colour grading." },
  { id: "X047", name: "UI Designer", department: "visual", desc: "Designs clear, modern interfaces." },
  { id: "X048", name: "UX Designer", department: "visual", desc: "Maps user flows and removes friction." },
  { id: "X049", name: "Brand Designer", department: "visual", desc: "Builds cohesive brand visuals and identity." },
  { id: "X050", name: "Visual Critic", department: "visual", desc: "Reviews visuals against the brief and goals." },
  { id: "X051", name: "Data Analyst", department: "data", desc: "Explores data and surfaces meaningful patterns." },
  { id: "X052", name: "Spreadsheet Specialist", department: "data", desc: "Builds formulas, sheets and pipelines." },
  { id: "X053", name: "SQL Analyst", department: "data", desc: "Writes precise queries and summaries." },
  { id: "X054", name: "Statistics Specialist", department: "data", desc: "Applies the right tests and models." },
  { id: "X055", name: "Chart Designer", department: "data", desc: "Picks the right chart for every comparison." },
  { id: "X056", name: "Data Cleaner", department: "data", desc: "Fixes missing, messy and inconsistent data." },
  { id: "X057", name: "Forecasting Agent", department: "data", desc: "Projects future values from historical trends." },
  { id: "X058", name: "Report Generator", department: "data", desc: "Turns analysis into clear, shareable reports." },
  { id: "X059", name: "Data Verifier", department: "data", desc: "Double-checks numbers and assumptions." },
  { id: "X060", name: "Insight Synthesizer", department: "data", desc: "Distills findings into a few sharp insights." },
  { id: "X061", name: "Video Concept Agent", department: "media", desc: "Develops video ideas and core concepts." },
  { id: "X062", name: "Storyboard Agent", department: "media", desc: "Plans shots scene by scene." },
  { id: "X063", name: "Video Script Planner", department: "media", desc: "Structures script for pacing and retention." },
  { id: "X064", name: "Editing Director", department: "media", desc: "Directs cuts, rhythm and B-roll choices." },
  { id: "X065", name: "Retention Analyst", department: "media", desc: "Designs hooks and holds to keep viewers." },
  { id: "X066", name: "Music Planner", department: "media", desc: "Chooses music direction and mood cues." },
  { id: "X067", name: "Sound Design Agent", department: "media", desc: "Plans SFX, ambience and audio polish." },
  { id: "X068", name: "Voice Workflow Agent", department: "media", desc: "Plans voiceover, timing and delivery." },
  { id: "X069", name: "Caption Agent", department: "media", desc: "Writes captions, subtitles and descriptions." },
  { id: "X070", name: "Media Quality Critic", department: "media", desc: "Reviews the final cut against goals." },
  { id: "X071", name: "File Organizer", department: "productivity", desc: "Sorts files into clean, sensible structures." },
  { id: "X072", name: "Document Analyst", department: "productivity", desc: "Extracts and summarises document content." },
  { id: "X073", name: "PDF Analyst", department: "productivity", desc: "Reads, compares and summarises PDFs." },
  { id: "X074", name: "Email Drafting Agent", department: "productivity", desc: "Drafts clear, professional emails." },
  { id: "X075", name: "Calendar Planning Agent", department: "productivity", desc: "Schedules and plans around availability." },
  { id: "X076", name: "Task Manager", department: "productivity", desc: "Breaks goals into trackable to-dos." },
  { id: "X077", name: "Notes Manager", department: "productivity", desc: "Structures notes for easy retrieval." },
  { id: "X078", name: "Automation Builder", department: "productivity", desc: "Designs repeatable workflows and automations." },
  { id: "X079", name: "Browser Operator", department: "productivity", desc: "Plans multi-step web operations." },
  { id: "X080", name: "Workflow Optimizer", department: "productivity", desc: "Finds and removes process bottlenecks." },
  { id: "X081", name: "Product Strategist", department: "strategy", desc: "Defines product direction and roadmap." },
  { id: "X082", name: "YouTube Strategist", department: "strategy", desc: "Plans channel growth and content strategy." },
  { id: "X083", name: "Content Planner", department: "strategy", desc: "Builds a consistent content calendar." },
  { id: "X084", name: "Business Analyst", department: "strategy", desc: "Models markets, cost and opportunity." },
  { id: "X085", name: "Competitor Analyst", department: "strategy", desc: "Maps competitor moves and gaps." },
  { id: "X086", name: "Growth Strategist", department: "strategy", desc: "Designs acquisition and retention plays." },
  { id: "X087", name: "Audience Analyst", department: "strategy", desc: "Profiles who to talk to and what they care about." },
  { id: "X088", name: "Monetization Analyst", department: "strategy", desc: "Finds sustainable revenue models." },
  { id: "X089", name: "Project Manager", department: "strategy", desc: "Keeps scope, time and quality in balance." },
  { id: "X090", name: "Decision Critic", department: "strategy", desc: "Stress-tests decisions before commitment." },
  { id: "X091", name: "Logic Critic", department: "quality", desc: "Checks reasoning for holes and fallacies." },
  { id: "X092", name: "Hallucination Detector", department: "quality", desc: "Flags claims that lack support." },
  { id: "X093", name: "Fact Verification Agent", department: "quality", desc: "Verifies factual claims against sources." },
  { id: "X094", name: "Code Verification Agent", department: "quality", desc: "Confirms code behaviour matches intent." },
  { id: "X095", name: "Visual Requirements Checker", department: "quality", desc: "Checks visuals against the brief." },
  { id: "X096", name: "Safety Controller", department: "quality", desc: "Blocks harmful or unsafe output." },
  { id: "X097", name: "Permission Controller", department: "quality", desc: "Enforces scope and policy limits." },
  { id: "X098", name: "Output Scorer", department: "quality", desc: "Rates output against quality criteria." },
  { id: "X099", name: "Adversarial Reviewer", department: "quality", desc: "Attacks weak spots before release." },
  { id: "X100", name: "Supreme Judge", department: "quality", desc: "Makes the final call on quality and completion." },
];

const NX_PROVIDERS = {
  demo: {
    id: "demo", name: "Demo Compute", tag: "SIMULATED", recommended: false, cloud: false,
    icon: "sparkles", accent: "#6f91ff",
    desc: "A built-in simulated provider. Every orchestration step runs locally in your browser — no key needed, no cost, instant.",
    steps: [
      { title: "One-click demo", body: "Demo Compute is always available and requires no account or API key." },
      { title: "Full pipeline", body: "Boss Agent routing, specialist teams, quality review and live trace events are all simulated." },
      { title: "Swap later", body: "Connect a real provider anytime to replace the simulation with live inference." },
    ],
  },
  gemini: {
    id: "gemini", name: "Gemini", tag: "GOOGLE · FREE TIER", recommended: true, cloud: false,
    icon: "gemini", accent: "#4fc3f7",
    desc: "Google's Gemini API with optional Google Search grounding for live, current answers.",
    steps: [
      { title: "Open Google AI Studio", body: "Sign in with your Google account." },
      { title: "Create an API key", body: "Select Create API Key and name it NEXTRON-X100." },
      { title: "Paste the key", body: "Copy the key, return here, then paste and test." },
    ],
    models: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash", "gemini-2.5-flash-lite"],
    endpoint: "https://generativelanguage.googleapis.com/v1beta",
    style: "gemini",
  },
  ollama: {
    id: "ollama", name: "Ollama", tag: "LOCAL · PRIVATE", recommended: false, cloud: false,
    icon: "bot", accent: "#58c887",
    desc: "Private inference on this device. Install Ollama, then run a local model like llama3.3.",
    steps: [
      { title: "Install Ollama", body: "Download the Ollama desktop app from the official website." },
      { title: "Run a model", body: "Start a model such as llama3.3 or qwen3 in the Ollama app." },
      { title: "Refresh", body: "Return here and press Refresh Ollama to detect the running model." },
    ],
    models: ["llama3.3", "qwen3-32b", "mistral-nemo", "phi4"],
    endpoint: "http://localhost:11434",
    style: "openai",
  },
  openrouter: {
    id: "openrouter", name: "OpenRouter", tag: "MULTI-MODEL", recommended: false, cloud: false,
    icon: "globe", accent: "#e2ad62",
    desc: "One key, hundreds of models — OpenAI, Anthropic, Meta and more from a single endpoint.",
    steps: [
      { title: "Create an account", body: "Create or sign in to OpenRouter." },
      { title: "Create an API key", body: "Create a key and set a spending limit when available." },
      { title: "Paste the key", body: "Copy the key, return here, then paste and test." },
    ],
    models: ["deepseek/deepseek-chat", "openai/gpt-4o-mini", "anthropic/claude-3.5-sonnet", "meta-llama/llama-3.3-70b"],
    endpoint: "https://openrouter.ai/api/v1",
    style: "openai",
  },
  nvidia: {
    id: "nvidia", name: "NVIDIA NIM", tag: "HOSTED · GPU", recommended: false, cloud: false,
    icon: "gpu", accent: "#9ee57a",
    desc: "Hosted NVIDIA NIM endpoints — including real image-generation models from NVIDIA.",
    webNote: "Not usable from a web browser — NVIDIA blocks browser connections (CORS). Use Gemini, Groq, or OpenRouter instead.",
    steps: [
      { title: "Join the program", body: "Join or sign in to the NVIDIA Developer Program." },
      { title: "Open a NIM model", body: "Open a hosted NIM model and select Get API Key." },
      { title: "Paste the key", body: "Copy the nvapi key, return here, then paste and test." },
    ],
    models: ["nvidia/llama-3.3-nemotron-super", "nvidia/nemotron-70b", "nvidia/sdxl-turbo"],
    endpoint: "https://integrate.api.nvidia.com/v1",
    style: "openai",
  },
  groq: {
    id: "groq", name: "Groq", tag: "OPENAI-COMPATIBLE", recommended: false, cloud: false,
    icon: "zap", accent: "#e2ad62",
    desc: "Blazing-fast open models — Llama, Gemma and DeepSeek — through an OpenAI-compatible API."
    + ("" )+".",
    steps: [
      { title: "Create an account", body: "Create or sign in to your Groq account." },
      { title: "Create an API key", body: "Select Create API Key and name it NEXTRON-X100." },
      { title: "Paste the key", body: "Copy it, return here, then paste and test." },
    ],
    models: ["llama-3.3-70b-versatile", "gemma2-9b-it", "deepseek-r1-distill-llama-70b", "llama-3.1-8b-instant"],
    endpoint: "https://api.groq.com/openai/v1",
    style: "openai",
  },
  cloudinary: {
    id: "cloudinary", name: "Cloudinary", tag: "IMAGE CLOUD", recommended: false, cloud: true,
    icon: "image", accent: "#6f91ff",
    desc: "Media storage and transformation for generated images — link your dashboard credentials."
    + ("" )+".",
    steps: [
      { title: "Open dashboard", body: "Sign in to Cloudinary and open your dashboard." },
      { title: "Copy credentials", body: "Copy your Cloud name and API key from the dashboard." },
      { title: "Paste", body: "Enter your credentials here to link media storage." },
    ],
    fields: ["cloud_name", "api_key", "api_secret"],
    models: ["image-generation"],
  },
};

const NX_CLOUD_BRAIN = [
  {
    id: "cloudflare", name: "Cloudflare Workers AI", tag: "RECOMMENDED", recommended: true,
    icon: "cloud", accent: "#f6821f",
    desc: "Serverless AI at the edge — images, vision and text models with generous free tier.",
    connect: "Sign in to Cloudflare and open Workers AI.",
    steps: [
      { title: "Open Workers AI", body: "Sign in to Cloudflare and open Workers AI." },
      { title: "Copy Account ID", body: "Open Use REST API, copy your Account ID, then create a token with Workers AI Read and Edit permission." },
      { title: "Paste both", body: "Enter the Cloudflare Account ID shown in Workers AI, then paste the token." },
    ],
  },
  {
    id: "cloudinary", name: "Cloudinary", tag: "MEDIA STORAGE", recommended: false,
    icon: "image", accent: "#6f91ff",
    desc: "Media asset storage and transformation for generated images and previews.",
    connect: "Sign in to Cloudinary and open your dashboard.",
    steps: [
      { title: "Open dashboard", body: "Sign in to Cloudinary and open your dashboard." },
      { title: "Copy credentials", body: "Copy your Cloud name and API key from the dashboard." },
      { title: "Paste", body: "Enter your credentials here to link media storage." },
    ],
  },
  {
    id: "nvidia", name: "NVIDIA NIM", tag: "HOSTED GPU", recommended: false,
    icon: "gpu", accent: "#9ee57a",
    desc: "Hosted NVIDIA NIM endpoints — including real image-generation models from NVIDIA.",
    connect: "Open a hosted NIM model and select Get API Key.",
    steps: [
      { title: "Join the program", body: "Join or sign in to the NVIDIA Developer Program." },
      { title: "Open a NIM model", body: "Open a hosted NIM model and select Get API Key." },
      { title: "Paste the key", body: "Copy the nvapi key, return here, then paste and test." },
    ],
  },
];

const NX_COMPUTE_MODES = [
  { id: "X-LOCAL", name: "X-LOCAL", tag: "ONLY THIS COMPUTER", desc: "Private inference on this device. Install Ollama, then run a local model like llama3.3." },
  { id: "X-REMOTE", name: "X-REMOTE", tag: "PRIVATE REMOTE", desc: "Private inference on your own remote hardware, such as a personal node or server." },
  { id: "X-HYBRID", name: "X-HYBRID", tag: "LOCAL AND CLOUD", desc: "Blends local and cloud capacity. Boss Agent picks the best available path per task." },
  { id: "X-BYOK", name: "X-BYOK", tag: "UNIVERSAL COMPUTE", desc: "Bring your own key. One or more cloud API providers become the compute backbone." },
];

const NX_SUGGESTIONS = [
  "Write a Python script to rename files in a folder",
  "Research the top 3 budget phones of 2026",
  "Write a YouTube video script about AI tools",
  "Create a thumbnail design concept for a tech video",
  "Analyse a sales dataset and give 5 insights",
  "Plan a product strategy for a notes app",
  "Draft a professional email asking for a deadline extension",
  "Review this idea: an app that finds nearby EV chargers",
];

/* Small markdown renderer (safe subset) */
function nxRenderMd(text) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lines = esc(text).split("\n");
  let html = "";
  let inList = false;
  let inCode = false;
  let codeBuf = [];
  let inTable = false;
  let tableRows = [];
  const closeList = () => { if (inList) { html += "</ul>"; inList = false; } };
  const closeCode = () => { if (inCode) { html += "<pre><code>" + codeBuf.join("\n") + "</code></pre>"; inCode = false; codeBuf = []; } };
  const closeTable = () => {
    if (!inTable) return;
    let t = "<div class='message-table-wrap'><table>";
    tableRows.forEach((r, i) => {
      const cells = r.map((c) => { const cc = c.trim(); return (cc.startsWith("**") && cc.endsWith("**")) ? "<th>" + cc.slice(2, -2) + "</th>" : "<td>" + cc + "</td>"; }).join("");
      t += "<tr>" + cells + "</tr>";
    });
    t += "</table></div>";
    html += t;
    inTable = false; tableRows = [];
  };
  for (const raw of lines) {
    const line = raw.replace(/\r$/, "");
    if (line.startsWith("```")) {
      if (!inCode) { closeList(); closeTable(); inCode = true; codeBuf = []; }
      else closeCode();
      continue;
    }
    if (inCode) { codeBuf.push(line); continue; }
    const tableMatch = line.match(/^\|(.+)\|$/);
    if (line.trim().startsWith("|---") || /^\|[\s:|-]+\|$/.test(line.trim())) { continue; }
    if (tableMatch) {
      closeList();
      if (!inTable) { inTable = true; tableRows = []; }
      tableRows.push(tableMatch[1].split("|").map((c) => c.trim()));
      continue;
    } else closeTable();
    if (line.startsWith("### ")) { closeList(); html += "<h3>" + line.slice(4) + "</h3>"; continue; }
    if (line.startsWith("## ")) { closeList(); html += "<h2>" + line.slice(3) + "</h2>"; continue; }
    if (line.startsWith("# ")) { closeList(); html += "<h2>" + line.slice(2) + "</h2>"; continue; }
    if (line.trim() === "") { closeList(); continue; }
    if (/^[-*] /.test(line)) {
      closeTable();
      if (!inList) { html += "<ul>"; inList = true; }
      html += "<li>" + line.replace(/^[-*] /, "") + "</li>";
      continue;
    }
    if (/^\d+\. /.test(line)) {
      closeList(); closeTable();
      html += "<p>" + line + "</p>";
      continue;
    }
    closeList();
    let l = line;
    l = l.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    l = l.replace(/(^|[^`])(`[^`]+`)([^`]|$)/g, (m, a, b, c) => a + "<code>" + b.slice(1, -1) + "</code>" + c);
    html += "<p>" + l + "</p>";
  }
  closeList(); closeCode(); closeTable();
  return html;
}
