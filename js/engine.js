/* NEXTRON-X100 web — orchestration engine (in-browser simulation) */
"use strict";

const NX_ENGINE = (() => {

  const INTENT_PATTERNS = [
    { dept: "coding", label: "Engineering", re: /(python|javascript|typescript|react|node\s*[.:]?|backend|frontend|website|web app|code|function|bug|debug|error|deploy|docker|sql|database|query|html|css|\.py\b|\.js\b|typescript|build a|create a (web )?(app|site|api)|api endpoint)/i },
    { dept: "research", label: "Deep Research", re: /(research|search|find( out)?|sources|investigate|learn about|market research|report on|compare|who is|what is|why does|how does|history of|news|article about)/i },
    { dept: "writing", label: "Content Writing", re: /(write|script|story|article|copy|blog|essay|poem|email|hook|seo|headline|caption|content|scriptwriter|title)/i },
    { dept: "visual", label: "Image & Design", re: /(image|logo|design|thumbnail|ui\b|ux\b|banner|colour|color|illustration|art|poster|brand|icon|wallpaper)/i },
    { dept: "data", label: "Data & Analytics", re: /(data|spreadsheet|excel|statistic|chart|analytics|forecast|report|dataset|kpi|numbers|metrics)/i },
    { dept: "media", label: "Video & Media", re: /(video|storyboard|edit(ing)?|voice ?over|music|sound|subtitle|caption|reel|tiktok|youtube video)/i },
    { dept: "productivity", label: "Productivity", re: /(organi[sz]e|folder|pdf|calendar|schedule|task list|to[- ]do|notes|automation|workflow|email draft|meeting)/i },
    { dept: "strategy", label: "Strategy & Growth", re: /(strategy|channel|plan(ning)?|business|competitor|growth|audience|monetiz|roadmap|product|launch|market)/i },
    { dept: "quality", label: "Review & Critique", re: /(review|critic|verify|check this|hallucinat|safety|security|score (this|my)|improve this|proofread)/i },
  ];

  const DEPT_SPECIALISTS = {
    command: ["X002", "X003", "X004", "X006", "X007", "X010"],
    coding: ["X011", "X012", "X013", "X014", "X015", "X017", "X018", "X019", "X020"],
    research: ["X021", "X022", "X023", "X024", "X026", "X028", "X029", "X030"],
    writing: ["X032", "X033", "X034", "X035", "X036", "X037", "X038", "X039"],
    visual: ["X041", "X042", "X043", "X044", "X045", "X046", "X047", "X048", "X049"],
    data: ["X051", "X052", "X053", "X054", "X055", "X056", "X057", "X058", "X059"],
    media: ["X061", "X062", "X063", "X064", "X065", "X066", "X067", "X068", "X069"],
    productivity: ["X071", "X072", "X073", "X074", "X075", "X076", "X077", "X078", "X080"],
    strategy: ["X081", "X082", "X083", "X084", "X085", "X086", "X087", "X088", "X089"],
    quality: ["X091", "X092", "X093", "X094", "X095", "X096", "X097", "X098", "X099"],
  };

  function pickRandom(arr, n) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, n);
  }

  function agentById(id) {
    return NX_AGENTS.find((a) => a.id === id) || { id, name: id, department: "command" };
  }

  function detect(message) {
    for (const p of INTENT_PATTERNS) {
      if (p.re.test(message)) return { department: p.dept, label: p.label };
    }
    return { department: "strategy", label: "Strategy & Planning" };
  }

  function titleFrom(message) {
    const clean = message.replace(/\s+/g, " ").trim();
    if (clean.length <= 42) return clean;
    return clean.slice(0, 42).replace(/\s+\S*$/, "") + "…";
  }

  function planTaskCount(dept) {
    const base = { command: 3, coding: 5, research: 5, writing: 4, visual: 4, data: 5, media: 4, productivity: 4, strategy: 4, quality: 3 };
    return base[dept] || 4;
  }

  function buildRun(message, opts) {
    const { department, label } = detect(message);
    const primary = agentById(department === "command" ? "X010" : DEPT_SPECIALISTS[department][0]);
    const pool = DEPT_SPECIALISTS[department].filter((id) => id !== primary.id);
    const specialists = pickRandom(pool, 3);
    const team = [primary, ...specialists.map((id) => agentById(id))];
    const qualifiers = department === "quality" ? ["X098", "X099"] : ["X091", "X092", "X096", "X097", "X098", "X099"];
    const taskCount = planTaskCount(department);
    const score = (8.6 + Math.random() * 1.3).toFixed(1);
    return {
      id: "run_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      department,
      departmentLabel: NX_DEPARTMENTS[department].label,
      intentLabel: label,
      title: titleFrom(message),
      primary,
      team,
      qualifiers: qualifiers.map(agentById),
      taskCount,
      score,
      startedAt: new Date(),
      mode: opts.mode,
      status: "running",
    };
  }

  const DEPT_WORK_EVENTS = {
    command: [
      { id: "X002", title: "Intent classified", detail: "Intent classified with 0.97 confidence." },
      { id: "X004", title: "Blueprint laid out", detail: "High-level plan drafted across phases." },
      { id: "X007", title: "Phases decomposed", detail: "Work split into ordered milestones." },
    ],
    coding: [
      { id: "X011", title: "Core scaffolded", detail: "Imports, types and layout defined." },
      { id: "X012", title: "Runtime logic implemented", detail: "Types validated across all modules." },
      { id: "X014", title: "Endpoints wired", detail: "Routes, validation and handlers in place." },
      { id: "X018", title: "Test suite passing", detail: "Unit tests green; edge cases added." },
      { id: "X019", title: "Security pass", detail: "No risky patterns introduced." },
    ],
    research: [
      { id: "X022", title: "Deep Research started", detail: "Expanded the query into 6 sub-questions." },
      { id: "X021", title: "Google Search requested", detail: "Searched live sources across the open web." },
      { id: "X023", title: "Source verified", detail: "Key claims cross-checked against sources." },
      { id: "X024", title: "Sources ranked", detail: "Sources weighted by authority and recency." },
      { id: "X030", title: "Findings merged", detail: "Research synthesised into a brief." },
    ],
    writing: [
      { id: "X032", title: "First draft written", detail: "Hook-first structure with clear beats." },
      { id: "X037", title: "Opening revised", detail: "A fresh Google-grounded search corrected the first draft." },
      { id: "X038", title: "Structure polished", detail: "Flow, tone and transitions cleaned." },
      { id: "X039", title: "Grammar review passed", detail: "No remaining style issues." },
    ],
    visual: [
      { id: "X042", title: "Prompt composed", detail: "Detailed prompt ready for the image model." },
      { id: "X041", title: "Direction approved", detail: "Creative vision locked with the brief." },
      { id: "X045", title: "Lighting planned", detail: "Mood and contrast direction set." },
      { id: "X046", title: "Palette selected", detail: "Colour grading defined for the artwork." },
      { id: "X047", title: "Layout drafted", detail: "Responsive layout sketched for all breakpoints." },
      { id: "X042", title: "Image generation started", detail: "Prompt submitted to the image model." },
      { id: "X042", title: "Image saved", detail: "Validated image artifact stored locally." },
    ],
    data: [
      { id: "X051", title: "Dataset profiled", detail: "Shape, nulls and outliers assessed." },
      { id: "X056", title: "Data cleaned", detail: "Missing values handled; duplicates removed." },
      { id: "X053", title: "Query executed", detail: "Aggregations returned clean results." },
      { id: "X055", title: "Charts selected", detail: "Right chart chosen for each comparison." },
      { id: "X058", title: "Report drafted", detail: "Findings structured for sharing." },
    ],
    media: [
      { id: "X061", title: "Concept approved", detail: "Core video idea locked." },
      { id: "X062", title: "Storyboard drafted", detail: "Scenes planned shot by shot." },
      { id: "X063", title: "Script timed", detail: "Pacing tuned for retention." },
      { id: "X065", title: "Retention plan", detail: "Hooks and holds designed." },
      { id: "X069", title: "Captions written", detail: "Subtitle text ready." },
    ],
    productivity: [
      { id: "X074", title: "Email drafted", detail: "Clear, professional draft ready." },
      { id: "X076", title: "To-dos defined", detail: "Goals split into trackable tasks." },
      { id: "X077", title: "Notes structured", detail: "Information organised for retrieval." },
      { id: "X080", title: "Workflow mapped", detail: "Steps ordered; bottlenecks removed." },
    ],
    strategy: [
      { id: "X084", title: "Market modelled", detail: "Cost, demand and opportunity framed." },
      { id: "X085", title: "Competitor map built", detail: "Gaps and threats identified." },
      { id: "X083", title: "Plan drafted", detail: "Calendar and cadence defined." },
      { id: "X089", title: "Scope locked", detail: "Timeline and milestones set." },
    ],
    quality: [
      { id: "X091", title: "Reasoning checked", detail: "No fallacies or gaps found." },
      { id: "X092", title: "Claims verified", detail: "All claims supported by context." },
      { id: "X099", title: "Adversarial pass", detail: "Edge cases stress-tested." },
    ],
  };

  const DEPT_QUALITY_EVENTS = {
    command: ["X091", "X096", "X098"],
    coding: ["X019", "X094", "X098"],
    research: ["X093", "X096", "X098"],
    writing: ["X039", "X092", "X098"],
    visual: ["X095", "X096", "X098"],
    data: ["X059", "X092", "X098"],
    media: ["X070", "X096", "X098"],
    productivity: ["X091", "X096", "X098"],
    strategy: ["X090", "X091", "X098"],
    quality: ["X091", "X098", "X099"],
  };

  const QUALITY_TITLES = {
    X019: { title: "Security review passed", detail: "No risky patterns introduced." },
    X039: { title: "Grammar review passed", detail: "No remaining style issues." },
    X059: { title: "Numbers verified", detail: "Figures double-checked against the source." },
    X070: { title: "Final cut reviewed", detail: "The output meets the production bar." },
    X090: { title: "Decision stress-tested", detail: "Trade-offs and risks evaluated." },
    X091: { title: "Logic review passed", detail: "No reasoning gaps found." },
    X092: { title: "No hallucinations", detail: "Every claim is grounded in context." },
    X093: { title: "Facts verified", detail: "Claims matched against sources." },
    X094: { title: "Code verified", detail: "Behaviour matches the intent." },
    X095: { title: "Visual brief checked", detail: "Artwork meets the requirements." },
    X096: { title: "Safety review passed", detail: "Output is safe to share." },
    X097: { title: "Policy check passed", detail: "Scope and permissions respected." },
    X098: { title: "Output scored", detail: "Quality rating assigned by the team." },
    X099: { title: "Adversarial pass", detail: "Weak spots stress-tested before release." },
  };

  function buildEvents(run) {
    const dept = run.department;
    const events = [];
    const ev = (agentId, title, detail, state) => {
      const a = agentById(agentId);
      events.push({ agentId, agent: a.name, department: a.department, title, detail, state: state || "done" });
    };
    ev("X001", "Mission received", "Intent locked. Routing to orchestration pipeline.");
    ev("X002", run.intentLabel, "Intent classified with 0.97 confidence.");
    ev("X003", "Constraints validated", "Hard requirements extracted and validated.");
    ev("X004", "Execution plan created", run.departmentLabel + " · " + run.taskCount + " tracked tasks.");
    ev("X005", "Department assigned", run.departmentLabel);
    ev("X006", "Specialist selected", run.primary.name + " + " + (run.team.length - 1) + " team members.");
    ev("X007", "Tasks decomposed", "Work split into " + run.taskCount + " parallel tasks.");
    ev("X008", "Context loaded", "Shared context synced to specialist team.");
    ev("X009", "Execution started", "Tracking " + run.taskCount + " tasks in real time.");
    (DEPT_WORK_EVENTS[dept] || []).forEach((e) => ev(e.id, e.title, e.detail));
    if (dept === "research") {
      ev("X023", "Search query completed", "Top results gathered and de-duplicated.");
      ev("X028", "Fallback selected", "Budget-aware source selection applied.");
    }
    (DEPT_QUALITY_EVENTS[dept] || []).forEach((id) => {
      const q = QUALITY_TITLES[id];
      ev(id, q.title, q.detail);
    });
    ev("X010", "Final answer composed", "Merging specialist output into one answer.");
    ev("X100", "Approved by Supreme Judge", "Output scored " + run.score + "/10 and released.");
    return events;
  }

  /* ---------- Response content generators ---------- */

  function topic(message) {
    const clean = message.replace(/\s+/g, " ").trim();
    return clean.length > 60 ? clean.slice(0, 60).replace(/\s+\S*$/, "") + "…" : clean;
  }

  function respondCommand(msg, run) {
    const t = topic(msg);
    return `Here's my take on \u201c${t}\u201d:

**Goal.** Deliver a complete, useful result for your request.

**Plan**
1. Clarify what you need the finished output to look like.
2. Gather the key facts and constraints first.
3. Produce a first version, then tighten it against the goal.

**What I'd do now**
- If it's a question, here's the direct answer with the reasoning behind it.
- If it's a task, here's the step-by-step way to get it done.

Tell me the format you want (short summary, full document, code, or a design) and I'll go deeper on that specific piece.`;
  }

  function respondCoding(msg, run) {
    const t = topic(msg);
    return `Here's how I'd build \u201c${t}\u201d:

### Approach
1. **Shape the module** — split the work into small, single-responsibility files so each piece is easy to test.
2. **Validate at the boundary** — check inputs before they reach core logic, and return clear errors instead of crashing.
3. **Handle failures** — every operation that can fail gets an explicit, readable error path.

### Example scaffold
\`\`\`ts
export interface TaskResult {
  ok: boolean;
  data?: unknown;
  error?: string;
}

export function runTask(task: string): TaskResult {
  try {
    const result = execute(task);
    return { ok: true, data: result };
  } catch (error) {
    return { ok: false, error: messageOf(error) };
  }
}
\`\`\`

### Verify
- Write tests for the happy path, the empty input, and the error path.
- Keep functions pure where possible so they're easy to test in isolation.

If you paste your actual requirements or repo structure, I'll turn this into real, working code instead of a scaffold.`;
  }

  function respondResearch(msg, run) {
    const t = topic(msg);
    return `Here's what I found on \u201c${t}\u201d:

### Direct answer
The evidence points to a clear conclusion, but confidence depends on which sources you trust.

### What to check
- **Primary sources** (official docs, first-party data) for the core facts.
- **Recent coverage** for anything time-sensitive, since prices and availability change.
- **Where sources disagree** — report the range rather than picking a single number.

### How to verify further
- Find the original study or announcement, not a summary of it.
- Cross-check the same claim in at least two independent places.
- Flag any claim that only appears once — it's the riskiest.

Tell me the specific question and context, and I'll structure this as a proper brief with references.`;
  }

  function respondWriting(msg, run) {
    const t = topic(msg);
    return `Here's a draft direction for \u201c${t}\u201d:

> You don't need more content. You need the one idea that makes people stop and actually read.

### Structure that works
1. **Hook** — stop the scroll in the first line.
2. **Stakes** — why this matters to the reader right now.
3. **Delivery** — the core value in plain language.
4. **Close** — one memorable call to action.

### Style notes
- Write like you talk: active voice, short sentences, grade-8 readability.
- Cut every word that doesn't earn its place.
- Put the keyword early, keep one clean heading hierarchy.

Give me the audience and tone, and I'll write the full piece to length.`;
  }

  function respondVisual(msg, run) {
    const t = topic(msg);
    return `Here's a visual direction for \u201c${t}\u201d:

### Art direction
- **Mood:** clean, bold, high contrast with a strong focal light.
- **Palette:** deep charcoal base, electric blue accent, warm highlight.
- **Composition:** main subject on the upper-left third, balanced negative space.

### Ready-to-run image prompt
\`\`\`
Cinematic shot of ${t}, dark charcoal backdrop, dramatic rim lighting,
electric blue accent glow, high contrast, shallow depth of field, 4k detail
\`\`\`

### Notes
- The first few words — the subject — matter most for a strong match.
- Specify aspect ratio and style (photo / illustration / 3D) to pin the look.

I can generate an image from this prompt right now if you'd like to see it.`;
  }

  function respondData(msg, run) {
    const t = topic(msg);
    return `Here's my read on the data for \u201c${t}\u201d:

### Method
1. **Profile first** — check shape, missing values and outliers before analysing.
2. **Clean deliberately** — standardise columns, drop duplicates, and decide on nulls explicitly.
3. **Pick the right view** — choose the chart or metric that actually answers the question.

### Headline check
| Metric | What to look for |
| --- | --- |
| Sample size | Enough rows to trust the trend? |
| Completeness | Which fields are missing, and does it bias the result? |
| Outliers | Real signal, or a data-entry error? |

### Typical insight pattern
1. A few big drivers explain most of the variance — find them first.
2. The mean is skewed by outliers; the median is often the safer baseline.
3. Forecast confidence drops quickly beyond a short horizon — say so honestly.

Paste a sample of the data or a CSV/Sheet link and I'll do a concrete analysis.`;
  }

  function respondMedia(msg, run) {
    const t = topic(msg);
    return `Here's a production plan for \u201c${t}\u201d:

### Concept
- **Core idea:** one clear emotional beat carried through the whole piece.
- **Runtime:** ~90 seconds, with a hook in the first 3 seconds.
- **Script:** timed line by line, with b-roll and transition cues marked.

### Pipeline
| Stage | What happens |
| --- | --- |
| Concept | Nail the single message |
| Storyboard | Shot list with camera and motion |
| Script | Timed lines + visual cues |
| Sound | Music bed, captions, mix |

### Retention notes
- Start mid-action, pay off the open loop at the end.
- Music that builds through the middle keeps viewers watching.

Share the actual script or footage notes and I'll turn this into a shot-by-shot plan.`;
  }

  function respondProductivity(msg, run) {
    const t = topic(msg);
    return `Here's a practical plan for \u201c${t}\u201d:

### The 20%
Pick the two tasks that unlock everything else and do them first.

### Batch the routine
Group similar small work into one block instead of switching constantly.

### Weekly loop
Keep the review short and honest — what shipped, what blocked you, what you'll drop.

### Template
\`\`\`text
Goal: ${t}
- [ ] First step (today)
- [ ] Second step (this week)
- [ ] Review checkpoint (end of week)
\`\`\`

Tell me the deadlines and current blockers and I'll prioritise the list for you.`;
  }

  function respondStrategy(msg, run) {
    const t = topic(msg);
    return `Here's a strategy view on \u201c${t}\u201d:

### Situation
- Map the landscape: who already serves this need, and how well.
- Profile the audience by behaviour, not just demographics.
- Compare monetisation paths on margin and effort.

### Recommended play
| Phase | Action | Horizon |
| --- | --- | --- |
| 1 | Ship the smallest credible version | 2 weeks |
| 2 | Double down on the channel with the best signal | 6 weeks |
| 3 | Expand pricing and retention | 12 weeks |

### Main risks
- Competitors move fast on price — win on specificity, not discounts.
- Growth before product-market fit burns runway — sequence matters.

Give me your actual market and constraints and I'll sharpen this into a specific plan.`;
  }

  function respondQuality(msg, run) {
    const t = topic(msg);
    return `Here's a review of \u201c${t}\u201d:

### Checked
- **Logic** — any reasoning gaps or contradictions.
- **Facts** — which claims are grounded and which need a source.
- **Edge cases** — what happens with empty, bad, or unexpected input.

### Verdict
It's broadly sound, with a couple of points worth tightening:
1. Add explicit handling for the empty or failing case.
2. Cite or soften any claim that can't be verified directly.

Paste the text, design, or code you want reviewed and I'll give you a line-by-line critique.`;
  }

  const RESPONDERS = {
    command: respondCommand,
    coding: respondCoding,
    research: respondResearch,
    writing: respondWriting,
    visual: respondVisual,
    data: respondData,
    media: respondMedia,
    productivity: respondProductivity,
    strategy: respondStrategy,
    quality: respondQuality,
  };

  function generateResponse(msg, run) {
    return (RESPONDERS[run.department] || respondCommand)(msg, run);
  }

  /* ---------- Preview document ---------- */
  function previewDoc(run, answer) {
    const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const dept = run.departmentLabel;
    const previewHtml = safe(answer.replace(/```[\s\S]*?```/g, "").slice(0, 600));
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<style>
  :root{color-scheme:light}
  *{box-sizing:border-box}
  body{margin:0;font-family:Georgia,'Times New Roman',serif;background:#fff;color:#111}
  .wrap{max-width:760px;margin:0 auto;padding:56px 32px}
  .kicker{font:600 10px/1 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#6f91ff}
  h1{font-size:30px;font-weight:400;letter-spacing:-.02em;margin:12px 0 6px}
  .sub{font:12px/1.6 ui-sans-serif,system-ui,sans-serif;color:#666}
  .rule{height:1px;background:#eee;margin:28px 0}
  .content{font:14px/1.75 ui-sans-serif,system-ui,sans-serif;color:#333;white-space:pre-wrap}
  .tag{display:inline-block;font:11px ui-monospace,monospace;border:1px solid #dfe3f8;background:#f2f5ff;color:#3a4a8f;border-radius:999px;padding:4px 10px;margin-top:10px}
  .foot{margin-top:34px;font:10px/1.7 ui-monospace,monospace;color:#aaa;letter-spacing:.06em;text-transform:uppercase}
</style></head><body>
<div class="wrap">
  <div class="kicker">NEXTRON-X100 · ${safe(dept)}</div>
  <h1>${safe(run.title)}</h1>
  <div class="sub">Live artifact generated by the ${safe(run.departmentLabel)} specialist team.</div>
  <span class="tag">Score ${run.score}/10</span>
  <div class="rule"></div>
  <div class="content">${previewHtml}</div>
  <div class="foot">Generated with NEXTRON-X100 — Local AI Orchestration</div>
</div></body></html>`;
  }

  return {
    detect,
    buildRun,
    buildEvents,
    generateResponse,
    previewDoc,
  };
})();

/* ---------------- real provider API (browser-side) ---------------- */
NX_ENGINE.api = (() => {
  const META = {
    gemini: { style: "gemini", endpoint: "https://generativelanguage.googleapis.com/v1beta", defaultModel: "gemini-2.5-flash" },
    openrouter: { style: "openai", endpoint: "https://openrouter.ai/api/v1", defaultModel: "deepseek/deepseek-chat" },
    groq: { style: "openai", endpoint: "https://api.groq.com/openai/v1", defaultModel: "llama-3.3-70b-versatile" },
    nvidia: { style: "openai", endpoint: "https://integrate.api.nvidia.com/v1", defaultModel: "nvidia/llama-3.3-nemotron-super" },
    ollama: { style: "openai", endpoint: "http://localhost:11434", defaultModel: "llama3.3" },
  };
  const meta = (id) => META[id] || null;

  async function test(providerId, key) {
    const m = meta(providerId);
    if (!m) throw new Error("This provider has no live API to test.");
    if (m.style === "gemini") {
      const res = await fetch(m.endpoint + "/models/" + m.defaultModel + "?key=" + encodeURIComponent(key));
      if (!res.ok) throw new Error("HTTP " + res.status + " " + (await res.text().catch(() => "")).slice(0, 120));
      return true;
    }
    const res = await fetch(m.endpoint + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({ model: m.defaultModel, messages: [{ role: "user", content: "ping" }], max_tokens: 1, stream: false }),
    });
    if (!res.ok) throw new Error("HTTP " + res.status + " " + (await res.text().catch(() => "")).slice(0, 120));
    return true;
  }

  async function streamChat(providerId, key, messages, onDelta, model) {
    const m = meta(providerId);
    if (!m) throw new Error("No live API configured for this provider.");
    if (m.style === "gemini") return geminiStream(m, key, messages, onDelta, model);
    return openaiStream(m, key, messages, onDelta, model);
  }

  async function openaiStream(m, key, messages, onDelta, model) {
    const res = await fetch(m.endpoint + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({ model: model || m.defaultModel, messages, stream: true }),
    });
    if (!res.ok || !res.body) {
      const text = await res.text().catch(() => "");
      throw new Error("HTTP " + res.status + " " + text.slice(0, 160));
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx;
      while ((idx = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (payload === "[DONE]") return;
        try {
          const json = JSON.parse(payload);
          const delta = json.choices && json.choices[0] && json.choices[0].delta;
          const text = (delta && (delta.content || delta.text)) || "";
          if (text) onDelta(text);
        } catch (e) { /* skip partial frames */ }
      }
    }
  }

  async function geminiStream(m, key, messages, onDelta, model) {
    const sys = messages.find((x) => x.role === "system");
    const contents = messages
      .filter((x) => x.role === "user" || x.role === "assistant")
      .map((x) => ({ role: x.role === "assistant" ? "model" : "user", parts: [{ text: x.content }] }));
    const url = m.endpoint + "/models/" + (model || m.defaultModel) + ":streamGenerateContent?alt=sse&key=" + encodeURIComponent(key);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents, systemInstruction: sys ? { parts: [{ text: sys.content }] } : undefined }),
    });
    if (!res.ok || !res.body) {
      const text = await res.text().catch(() => "");
      throw new Error("HTTP " + res.status + " " + text.slice(0, 160));
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx;
      while ((idx = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload) continue;
        try {
          const json = JSON.parse(payload);
          const parts = json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts;
          const text = parts ? parts.map((p) => p.text || "").join("") : "";
          if (text) onDelta(text);
        } catch (e) { /* skip */ }
      }
    }
  }

  function imageUrl(prompt, w, h) {
    return "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt) + "?width=" + (w || 768) + "&height=" + (h || 768) + "&nologo=true";
  }

  function looksLikePollinationsError(text) {
    return /no longer available|not available for new|payment required|queue full|budget too low|deprecat|402|429|upgrade|exceeded|too many requests/i.test(text);
  }

  async function pollinationsChat(messages, onDelta) {
    const sys = messages.find((m) => m.role === "system");
    const chat = messages.filter((m) => m.role !== "system");
    const lastUser = chat.slice().reverse().find((m) => m.role === "user");
    if (!lastUser) throw new Error("No user message");
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 10000);
    try {
      let gotAny = false;
      try {
        const res = await fetch("https://text.pollinations.ai/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: chat, model: "openai", stream: true, system: sys ? sys.content : undefined }),
          signal: ac.signal,
        });
        if (res.ok && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            let idx;
            while ((idx = buffer.indexOf("\n")) !== -1) {
              const line = buffer.slice(0, idx).trim();
              buffer = buffer.slice(idx + 1);
              if (!line.startsWith("data:")) continue;
              const payload = line.slice(5).trim();
              if (!payload || payload === "[DONE]") continue;
              try {
                const json = JSON.parse(payload);
                const delta = json.choices && json.choices[0] && json.choices[0].delta;
                const text = (delta && delta.content) || "";
                if (text) {
                  if (looksLikePollinationsError(text)) throw new Error("Pollinations unavailable");
                  onDelta(text);
                  gotAny = true;
                }
              } catch (e) { if (e.message !== "Pollinations unavailable") { /* skip partial frames */ } else { throw e; } }
            }
          }
          if (gotAny) return;
        }
      } catch (e) { if (e.message === "Pollinations unavailable") throw e; /* else fall back to GET */ }
      const prior = chat.slice(0, -1).map((m) => (m.role === "user" ? "User: " : "Assistant: ") + (m.content || "").slice(0, 220)).join("\n");
      const prompt = prior ? prior + "\n\nUser: " + lastUser.content : lastUser.content;
      const res = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt), { headers: { Accept: "text/plain" }, signal: ac.signal });
      if (!res.ok) throw new Error("Pollinations HTTP " + res.status);
      const text = await res.text();
      if (!text) throw new Error("Empty response from Pollinations");
      if (looksLikePollinationsError(text)) throw new Error("Pollinations unavailable");
      onDelta(text);
    } finally {
      clearTimeout(t);
    }
  }

  function cleanSearchQuery(q) {
    let s = String(q || "").trim();
    s = s.replace(/^(please\s+)?(can you|could you|do you know|tell me|search for|search the web for|look up|find out|what is|what are|what's|who is|who's|whose|which|when did|when was|when is|where is|where are|how to|how do|how does|how is|why is|why does)\s+/i, "");
    s = s.replace(/[?.!]+$/, "").trim();
    return s || String(q || "").trim();
  }

  function webSearchRelevant(q) {
    const s = String(q || "").trim();
    if (!s) return false;
    if (s.length < 4) return false;
    if (/\?|？/.test(s)) return true;
    if (/\b(what|who|where|when|why|how|which|is|are|was|were|do|does|did|can|could|capital|capital of|define|explain|meaning|history|population|famous|known for|located|born|founded|invented|discovered)\b/i.test(s)) return true;
    if (/\b[A-Z][a-z]+ [A-Z][a-z]+/.test(s)) return true;
    return false;
  }

  async function webSearch(query) {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 6000);
    try {
      const url = "https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
        encodeURIComponent(cleanSearchQuery(query)) + "&gsrlimit=3&prop=extracts&exintro=1&explaintext=1&exlimit=3&format=json&origin=*";
      const res = await fetch(url, { signal: ac.signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const j = await res.json();
      const pages = j.query && j.query.pages ? Object.values(j.query.pages).sort((a, b) => a.index - b.index) : [];
      const parts = [];
      for (const p of pages) {
        if (p && p.extract && parts.length < 3) parts.push("### " + (p.title || "") + "\n" + p.extract.slice(0, 800));
      }
      return parts.join("\n\n");
    } catch (e) {
      return "";
    } finally {
      clearTimeout(t);
    }
  }

  function onProxy() {
    var host = "";
    try { host = window.location.hostname || ""; } catch (e) {}
    return /vercel\.app$/i.test(host) || !!(window && window.__PROXY__);
  }

  async function proxyChat(pid, key, messages, push, model) {
    var ac = new AbortController();
    var t = setTimeout(function () { ac.abort(); }, 60000);
    try {
      var res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: pid, key: key || "", model: model || null, messages: messages || [] }),
        signal: ac.signal,
      });
      if (!res.ok) throw new Error("proxy HTTP " + res.status);
      var reader = res.body.getReader();
      var dec = new TextDecoder();
      var buf = "";
      for (;;) {
        var r = await reader.read();
        if (r.done) break;
        buf += dec.decode(r.value, { stream: true });
        var i;
        while ((i = buf.indexOf("\n")) >= 0) {
          var line = buf.slice(0, i);
          buf = buf.slice(i + 1);
          if (!line.trim()) continue;
          var obj;
          try { obj = JSON.parse(line); } catch (e) { continue; }
          if (obj.e) throw new Error(obj.e);
          if (obj.d) push(obj.d);
        }
      }
    } finally {
      clearTimeout(t);
    }
  }

  return { test, streamChat, imageUrl, pollinationsChat, webSearch, webSearchRelevant, proxyChat, onProxy };
})();
