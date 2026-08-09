# NEXTRON-X100 — Web

A responsive, same-look web version of the NEXTRON-X100 desktop app. It recreates the
original Electron app's interface and the 100-agent orchestration flow as a static
single-page application that runs entirely in the browser.

No build step, no backend — deploy anywhere static files are served (Vercel, GitHub
Pages, Netlify, a shared host, or `npx serve`).

## Highlights

- **100 agents** (`X001`–`X100`) across 10 departments, browsable in the Agent Lab
  with search and department filters.
- **Simulated AI orchestration**: Supreme Commander → Intent Detector → Requirement
  Analyst → Master Planner → Router → Specialist team → Supreme Judge, streamed live
  into an activity/trace panel with a score and summary.
- **Responsive UI**: desktop side panel, tablet, and mobile bottom navigation + drawer.
  Cloned design tokens (colors, fonts, spacing) from the original app's compiled CSS.
- **Cloud Brain**: simulated provider connections (Demo Compute default; Gemini,
  Ollama, OpenRouter, NVIDIA NIM UI included) and compute modes
  `X-LOCAL` / `X-REMOTE` / `X-HYBRID` / `X-BYOK`.
- **Artifacts**: coding runs produce an isolated, sandboxed "website preview" iframe
  rendered from the simulated output.
- **Persistence**: conversations, run history, settings, and connected providers are
  stored in `localStorage` (`nextron-x100-web:v1`) with run replay.

> Note: there is no real AI backend. Answers, trace events, and artifacts are generated
> deterministically in-browser from the request text. Provider "connections" are
> simulated; no credentials are transmitted anywhere.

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

## Deploy to Vercel

This is a zero-config static site:

1. Push this folder to a GitHub repository.
2. In Vercel, **Import Project** → select the repo.
3. Framework Preset: **Other** (or leave Auto) — no build command, no output
   directory changes needed.
4. Deploy. The site is served from `index.html`.

## Project structure

```
index.html          app shell (sidebar, topbar, work panel, dialogs)
styles.css          dark design system + responsive breakpoints (1120/850/560px)
js/data.js          100 agents, departments, providers, cloud cards, markdown renderer
js/engine.js        simulated orchestration: routing, events, response, preview doc
js/app.js           UI logic, state, streaming, settings, persistence
assets/             brand logo extracted from the original app
```
