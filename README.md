# NEXTRON-X100 — Web

A responsive, same-look web version of the NEXTRON-X100 desktop app. It recreates the
original Electron app's interface and the 100-agent orchestration flow as a static
single-page application that runs entirely in the browser.

No build step, no backend — deploy anywhere static files are served (Vercel, GitHub
Pages, Netlify, a shared host, or `npx serve`).

## Highlights

- **100 agents** (`X001`–`X100`) across 10 departments, browsable in the Agent Lab
  with search and department filters.
- **Real AI answers**: route each request to a connected AI provider (Gemini, Groq,
  OpenRouter, NVIDIA NIM) or the free keyless Pollinations chat, streamed into the
  conversation. Multi-turn memory keeps follow-ups coherent, and a Web search toggle
  grounds answers in live Wikipedia results.
- **Responsive UI**: desktop side panel, tablet, and mobile bottom navigation + drawer.
  Cloned design tokens (colors, fonts, spacing) from the original app's compiled CSS.
- **Cloud Brain**: provider connections (Demo Compute default; Gemini, Groq,
  OpenRouter, NVIDIA NIM) and compute modes
  `X-LOCAL` / `X-REMOTE` / `X-HYBRID` / `X-BYOK`.
- **Artifacts**: coding runs produce an isolated, sandboxed "website preview" iframe
  rendered from the answer's code.
- **Persistence**: conversations, run history, settings, and connected providers are
  stored in `localStorage` (`nextron-x100-web:v1`) with run replay.

> Without an API key the app uses the free Pollinations chat, which can be busy or
> unavailable — answers then fall back to offline context-aware replies. Connect an
> API key in Settings for consistent real-time answers.

## Run locally

Serve the folder with any static server:

```bash
python3 -m http.server 8000
```

or

```bash
npx serve .
```

Open `http://localhost:8000`.

When served by the Vercel proxy (see below) or on a Vercel deployment, AI calls are
routed through `api/chat` server-side, which bypasses browser CORS and free-tier rate
limits — this is what makes NVIDIA NIM usable.

## Deploy to Vercel

Zero-config deploy — the `/api` folder is picked up as serverless functions and the
rest as static files:

1. Push this folder to a GitHub repository.
2. In Vercel, **Import Project** → select the repo.
3. Framework Preset: **Other** (or leave Auto) — no build command, no output
   directory changes needed.
4. Deploy. The site is served from `index.html` and the AI proxy from `/api/chat`.

### Server-side API keys (optional)

The proxy uses the key pasted in Settings when present, and falls back to a
server-side environment variable so keys never have to live in the browser:

| Provider  | Env var              |
|-----------|----------------------|
| Gemini    | `NX_GEMINI_KEY`      |
| Groq      | `NX_GROQ_KEY`        |
| OpenRouter| `NX_OPENROUTER_KEY`  |
| NVIDIA NIM| `NX_NVIDIA_KEY`      |

## Project structure

```
index.html          app shell (sidebar, topbar, work panel, dialogs)
styles.css          dark design system + responsive breakpoints (1120/850/560px)
js/data.js          100 agents, departments, providers, cloud cards, markdown renderer
js/engine.js        orchestration routing, streaming, fallback responders, web search, proxy client
js/app.js           UI logic, state, streaming, settings, persistence
api/chat.js         Vercel serverless proxy: streams AI completions for all providers
assets/             brand logo extracted from the original app
```
