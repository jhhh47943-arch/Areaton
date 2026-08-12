/* NEXTRON-X100 web — application logic */
"use strict";

const ICONS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  "settings-2": '<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  "panel-left-close": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
  menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  "panel-right": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
  crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  cpu: '<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  "circle-alert": '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  "rotate-cw": '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  "eye-off": '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  loader: '<path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/>',
  "key-round": '<path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"/><circle cx="16.5" cy="7.5" r=".5"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  "bar-chart": '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>',
  video: '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
};

function icon(name, size) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-' + name + '" aria-hidden="true">' + (ICONS[name] || ICONS.zap) + "</svg>";
}

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function nowTime() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
}

function nowIso() { return new Date().toISOString(); }

function fmtWhen(iso) {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return mins + "m ago";
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs + "h ago";
  return d.toLocaleDateString();
}

function fmtDur(ms) {
  if (ms == null) return "—";
  const s = Math.round(ms / 1000);
  return s + "s";
}

function uid(prefix) {
  return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function initials(name) {
  return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---------------- state ---------------- */
const LS_KEY = "nextron-x100-web:v1";
let state = loadState();
let currentRunEvents = [];
let currentRunAnswer = "";
let running = false;
let stopRequested = false;
let currentPage = "chat";

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      return Object.assign({
        providerId: "demo",
        computeMode: "X-HYBRID",
        bossMode: true,
        webSearch: true,
        model: "auto",
        conversations: [],
        activeConvId: null,
        collapsed: false,
        workOpen: false,
        workTab: "trace",
        runs: [],
        followed: [],
        brainStepsOpen: true,
        keys: {},
      }, s);
    }
  } catch (e) { /* ignore */ }
  return {
    providerId: "demo",
    computeMode: "X-HYBRID",
    bossMode: true,
    webSearch: true,
    model: "auto",
    conversations: [],
    activeConvId: null,
    collapsed: false,
    workOpen: false,
    workTab: "trace",
    runs: [],
    followed: [],
    brainStepsOpen: true,
    keys: {},
  };
}

function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function provider() {
  return state.providerId ? NX_PROVIDERS[state.providerId] || null : null;
}

function isDemo() { return state.providerId === "demo"; }
function hasProvider() { return state.providerId != null; }

function activeConv() {
  return state.conversations.find((c) => c.id === state.activeConvId) || null;
}

/* ---------------- dom refs ---------------- */
const $ = (id) => document.getElementById(id);

/* ---------------- shell ---------------- */
function bindShell() {
  $("newChatBtn").addEventListener("click", newChat);
  $("sidebarSettingsBtn").addEventListener("click", () => navigate("settings"));
  $("mobileNavBtn").addEventListener("click", () => setSidebarOpen(true));
  $("mobileCloseBtn").addEventListener("click", () => setSidebarOpen(false));
  $("scrim").addEventListener("click", () => setSidebarOpen(false));
  $("sidebarToggleBtn").addEventListener("click", toggleCollapse);
  $("providerChip").addEventListener("click", () => navigate("settings"));
  $("previewToggleBtn").addEventListener("click", () => openWorkPanel("preview"));
  $("activityToggleBtn").addEventListener("click", () => openWorkPanel("trace"));
  $("workPanelCloseBtn").addEventListener("click", closeWorkPanel);
  document.querySelectorAll("#primaryNav button[data-page]").forEach((b) =>
    b.addEventListener("click", () => navigate(b.dataset.page)));
  document.querySelectorAll("[data-wtab]").forEach((b) =>
    b.addEventListener("click", () => setWorkTab(b.dataset.wtab)));
  $("conversationSearch").addEventListener("input", renderConversationList);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") { e.preventDefault(); toggleCollapse(); }
    if (e.key === "Escape") {
      if ($("dialogBackdrop").hidden === false) closeDialog();
      else if (state.workOpen && !running) closeWorkPanel();
      else if (state.collapsed && window.innerWidth > 850) toggleCollapse();
      else setSidebarOpen(false);
    }
  });
}

function setSidebarOpen(open) {
  $("sidePanel").classList.toggle("is-open", open);
  $("scrim").style.display = open ? "block" : "none";
}

function toggleCollapse() {
  state.collapsed = !state.collapsed;
  $("appShell").classList.toggle("is-sidebar-collapsed", state.collapsed);
  $("sidebarToggleBtn").setAttribute("aria-pressed", String(state.collapsed));
  save();
}

/* ---------------- navigation ---------------- */
function navigate(page, param) {
  currentPage = page;
  document.querySelectorAll("#primaryNav button[data-page]").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.page === page);
  });
  if (window.innerWidth <= 850) setSidebarOpen(false);
  renderPage(page, param);
}

function topbarMeta(page, conv) {
  switch (page) {
    case "agents": return { title: "Agent Lab", sub: "SPECIALIST REGISTRY" };
    case "brain": return { title: "Cloud Brain", sub: "UNIVERSAL COMPUTE" };
    case "activity": return { title: "Activity", sub: "Recorded by the backend" };
    case "settings": return { title: "Compute settings", sub: "Local and cloud" };
    default:
      return {
        title: conv ? conv.title : "New chat",
        sub: state.bossMode ? "Boss Agent - Automatic routing" : "Direct specialist mode · " + state.computeMode,
      };
  }
}

function renderPage(page, param) {
  const root = $("pageRoot");
  const meta = topbarMeta(page, activeConv());
  $("topbarTitle").textContent = meta.title;
  $("topbarSubtitle").textContent = meta.sub;
  if (page === "chat") renderChat(root);
  else if (page === "agents") renderAgents(root);
  else if (page === "brain") renderBrain(root, param);
  else if (page === "activity") renderActivity(root);
  else if (page === "settings") renderSettings(root, param);
}

/* ---------------- sidebar ---------------- */
function renderProviderChip() {
  const chip = $("providerChip");
  const note = $("providerNote");
  const noteText = $("providerNoteText");
  if (hasProvider()) {
    chip.classList.add("is-ready");
    $("providerChipLabel").textContent = isDemo() ? "Demo mode" : provider().name + " · Connected";
    note.classList.add("is-ready");
    noteText.textContent = isDemo()
      ? "Demo Compute ready — full pipeline simulated in your browser."
      : provider().name + " connected — " + (provider().models || []).length + " models available.";
    $("sidebarSettingsSub").textContent = provider().name;
  } else {
    chip.classList.remove("is-ready");
    $("providerChipLabel").textContent = "Connect a provider";
    note.classList.remove("is-ready");
    noteText.textContent = "No provider connected — connect one to begin.";
    $("sidebarSettingsSub").textContent = "Setup required";
  }
  chip.title = provider() ? "Compute: " + provider().name : "Compute settings";
}

function renderConversationList() {
  const list = $("conversationList");
  const q = $("conversationSearch").value.trim().toLowerCase();
  const items = state.conversations.filter((c) => !q || c.title.toLowerCase().includes(q));
  list.innerHTML = "";
  if (!items.length) {
    list.appendChild(el("<p>" + (q ? "No matches" : "No conversations yet") + "</p>"));
    return;
  }
  items.forEach((c) => {
    const b = el('<button class="' + (c.id === state.activeConvId ? "is-active" : "") + '">' + esc(c.title) + "</button>");
    b.addEventListener("click", () => openConversation(c.id));
    list.appendChild(b);
  });
}

/* ---------------- chat page ---------------- */
function renderChat(root) {
  const conv = activeConv();
  const empty = !conv || !conv.messages.length;
  const ws = el('<section class="chat-workspace ' + (empty ? "is-empty" : "") + '">' +
    '<div class="message-scroll" id="messageScroll"></div>' +
    '<div class="composer-area"></div></section>');
  root.innerHTML = "";
  root.appendChild(ws);

  const scroll = $("messageScroll");
  if (empty) {
    scroll.appendChild(el(
      '<div class="welcome-copy">' +
        '<div class="welcome-mark"><img alt="" src="assets/nextron-x100-logo.png?v=20260809"/></div>' +
        "<h1>How can NEXTRON help?</h1>" +
        "<p>One private workspace. The right local specialists for every task.</p>" +
        '<div class="welcome-suggestions"></div>' +
      "</div>"
    ));
    const box = scroll.querySelector(".welcome-suggestions");
    NX_SUGGESTIONS.forEach((s) => {
      const b = el("<button>" + esc(s) + "</button>");
      b.addEventListener("click", () => {
        const ta = ws.querySelector("textarea");
        ta.value = s;
        ta.focus();
        ta.dispatchEvent(new Event("input", { bubbles: true }));
      });
      box.appendChild(b);
    });
  } else {
    conv.messages.forEach((m) => scroll.appendChild(renderMessage(m)));
    requestAnimationFrame(() => scroll.scrollTop = scroll.scrollHeight);
  }

  renderComposer(ws, empty);
}

function renderMessage(m) {
  if (m.role === "user") {
    return el('<div class="message message--user"><div>' + nxRenderMd(m.content) + "</div></div>");
  }
  const node = el(
    '<div class="message">' +
      '<div class="assistant-mark" style="width:28px;height:28px;display:grid;place-items:center;flex:none;color:#20201e;background:#e9e8e2;border-radius:8px;font-family:Georgia,serif;font-size:15px;font-weight:700">N</div>' +
      '<div><span>' + (m.at ? fmtWhen(m.at) : "NEXTRON") + " · " + (m.deptLabel || "orchestration") + "</span>" +
      '<div class="message-content" data-runid="' + (m.runId || "") + '">' + nxRenderMd(m.content || "") + "</div>" +
      '<div class="message-actions">' +
        '<button class="msg-copy" data-copyrun="' + (m.runId || "") + '" title="Copy answer">' + icon("copy", 11) + "</button>" +
      "</div>" +
      "</div></div>"
  );
  const copyBtn = node.querySelector(".msg-copy");
  if (copyBtn) copyBtn.addEventListener("click", () => {
    const text = m.content || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast("Answer copied to clipboard.")).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast("Answer copied to clipboard."); } catch (e) { /* ignore */ }
      ta.remove();
    }
  });
  return node;
}

function renderComposer(ws, empty) {
  const area = ws.querySelector(".composer-area");
  let html = "";
  if (!hasProvider()) {
    html += '<button class="setup-callout" id="setupCallout">' +
      icon("circle-alert", 16) +
      "<span><strong>Connect one AI provider</strong><small>Use a cloud API, a private node, or an Ollama model.</small></span>" +
      "</button>";
  } else if (state.bossMode) {
    html += '<div class="boss-routing-note">' + icon("crown", 14) +
      "<div><strong>Boss Agent</strong><span>automatic routing</span></div></div>";
  }
  html += '<div class="chat-composer">' +
    '<textarea id="chatTextarea" placeholder="' + (hasProvider() ? "Message NEXTRON…" : "Connect an AI provider to begin…") + '" aria-label="Message NEXTRON"></textarea>' +
    '<div class="composer-toolbar">' +
      '<div class="routing-controls">' +
        '<button class="boss-mode-button ' + (state.bossMode ? "is-active" : "") + '" id="bossModeBtn" aria-label="Boss Agent mode" aria-pressed="' + state.bossMode + '">' + icon("crown", 14) + " Boss Agent</button>" +
        '<button class="web-search-button ' + (state.webSearch ? "is-active" : "") + '" id="webSearchBtn" aria-label="Web search" aria-pressed="' + state.webSearch + '" title="Search the web for answers">' + icon("globe", 13) + " Web</button>" +
        '<label class="model-select ' + (state.model === "auto" ? "is-automatic" : "") + '">' + icon("cpu", 14) +
          '<select id="modelSelect" aria-label="AI model"></select>' + icon("chevron-down", 13) +
        "</label>" +
      "</div>" +
      '<button class="send-button" id="sendBtn" aria-label="Send message" disabled>' + icon("arrow-up", 18) + "</button>" +
    "</div></div>" +
    '<small class="privacy-copy">' + (state.bossMode
      ? "Boss Agent selects only policy-allowed models and can switch when free capacity is unavailable."
      : "Direct mode sends to your selected model with no automatic routing.") + "</small>";

  area.innerHTML = html;

  const ta = $("chatTextarea");
  const send = $("sendBtn");
  const refresh = () => {
    const canSend = ta.value.trim().length > 0 && hasProvider() && !running;
    send.disabled = !canSend;
  };
  ta.addEventListener("input", refresh);
  ta.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (!send.disabled) sendMessage(); }
  });
  if ($("setupCallout")) $("setupCallout").addEventListener("click", () => navigate("settings"));
  $("bossModeBtn").addEventListener("click", () => {
    state.bossMode = !state.bossMode;
    save();
    renderPage("chat");
  });
  $("webSearchBtn").addEventListener("click", () => {
    state.webSearch = !state.webSearch;
    save();
    renderPage("chat");
  });
  renderModelSelect();
  send.addEventListener("click", sendMessage);
  if (!empty) ta.focus();
}

function renderModelSelect() {
  const sel = $("modelSelect");
  if (!sel) return;
  sel.innerHTML = "";
  const add = (v, label) => { const o = el("<option value='" + v + "'>" + esc(label) + "</option>"); sel.appendChild(o); };
  add("auto", "Automatic (Boss Agent)");
  const p = provider();
  if (p && p.models) {
    p.models.forEach((m) => add(m, m));
  } else {
    add("demo-models", "Simulated models");
  }
  sel.value = state.model === "auto" ? "auto" : state.model;
  sel.addEventListener("change", () => {
    state.model = sel.value;
    save();
    renderPage("chat");
  });
}

/* ---------------- conversation ---------------- */
function newChat() {
  state.activeConvId = null;
  save();
  navigate("chat");
}

function openConversation(id) {
  state.activeConvId = id;
  save();
  renderConversationList();
  navigate("chat");
}

function ensureConversation(title) {
  if (activeConv() && activeConv().messages.length) {
    return activeConv();
  }
  const conv = {
    id: uid("conv"),
    title: title || "New chat",
    createdAt: nowIso(),
    updatedAt: nowIso(),
    messages: [],
  };
  state.conversations.unshift(conv);
  state.activeConvId = conv.id;
  return conv;
}

/* ---------------- sending ---------------- */
async function sendMessage() {
  const ta = $("chatTextarea");
  if (!ta || !hasProvider() || running) return;
  const text = ta.value.trim();
  if (!text) return;
  ta.value = "";
  const conv = ensureConversation(NX_ENGINE.buildRun(text, { mode: state.computeMode }).title);
  conv.messages.push({ role: "user", content: text, at: nowIso() });
  conv.updatedAt = nowIso();
  save();
  renderConversationList();
  navigate("chat");
  await executeRun(conv, text);
}

async function executeRun(conv, userMsg) {
  running = true;
  stopRequested = false;
  const run = NX_ENGINE.buildRun(userMsg, { mode: state.computeMode });
  const events = NX_ENGINE.buildEvents(run);
  currentRunEvents = events;
  currentRunAnswer = NX_ENGINE.generateResponse(userMsg, run);

  const assistantMsg = { role: "assistant", content: "", at: nowIso(), deptLabel: run.departmentLabel, runId: run.id };
  conv.messages.push(assistantMsg);
  conv.updatedAt = nowIso();
  save();
  renderConversationList();
  renderChat($("pageRoot"));

  const scroll = $("messageScroll");
  const scrollDown = () => { scroll.scrollTop = scroll.scrollHeight; };

  renderTrace(events, 0);

  let started = Date.now();
  let finalAnswer = currentRunAnswer;
  try {
    if (!stopRequested) {
      try {
        const realText = await streamRealAnswer(assistantMsg, run, userMsg);
        if (realText) finalAnswer = realText;
      } catch (err) {
        if (canRealInfer()) {
          const msg = describeApiError(state.providerId, err);
          toast(msg);
          finalAnswer = currentRunAnswer + "\n\n_Note: the connected AI service couldn't be reached (" + ((err && err.message) || "request failed") + "), so this is an offline response. Check your API key and try again._";
        } else if (run._webContext) {
          finalAnswer = "Here's what I found online about \u201c" + userMsg + "\u201d:\n\n" + run._webContext.slice(0, 700) +
            "\n\n_Note: the free AI service is busy right now, so this is a summary of the web search results. Connect an API key in Settings for real-time answers._";
        } else {
          const ctx = offlineAnswer(userMsg, conv);
          finalAnswer = (ctx || currentRunAnswer) + "\n\n_Note: the free AI service is busy or unavailable right now — this is an offline response. Connect an API key in Settings for real-time answers._";
        }
        assistantMsg.content = "";
        await streamAnswer(assistantMsg, finalAnswer);
      }
    }
  } finally {
    run.status = stopRequested ? "cancelled" : "completed";
    run.durationMs = Date.now() - started;
    let visualPrompt = null;
    if (run.department === "visual" && finalAnswer) {
      const m = finalAnswer.match(/\[IMG:([^\]]+)\]/);
      visualPrompt = m ? m[1] : run.title;
      finalAnswer = finalAnswer.replace(/\[IMG:[^\]]+\]\s*/, "").trim();
    }
    const summary = {
      id: run.id, title: run.title, department: run.department,
      departmentLabel: run.departmentLabel, primary: run.primary.name,
      teamCount: run.team.length + run.qualifiers.length, score: run.score,
      status: run.status, createdAt: nowIso(), durationMs: run.durationMs,
      events: events.map((e) => Object.assign({}, e)),
      answer: finalAnswer,
    };
    state.runs.unshift(summary);
    running = false;
    if (stopRequested) {
      assistantMsg.content = (assistantMsg.content || "") + "\n\n_Run cancelled by user._";
    } else {
      assistantMsg.content = finalAnswer;
    }
    save();
    const contentNode = document.querySelector('.message-content[data-runid="' + run.id + '"]');
    if (contentNode) contentNode.innerHTML = nxRenderMd(assistantMsg.content);
    if (contentNode && run.department === "visual" && visualPrompt && !stopRequested) {
      attachVisualImage(contentNode, visualPrompt);
    }
    renderTraceFinal(run);
    renderPreview(run, finalAnswer);
    renderActivityIfOpen();
    scrollDown();
  }
}

async function streamAnswer(msg, answer) {
  const scroll = $("messageScroll");
  const contentNode = document.querySelector('.message-content[data-runid="' + msg.runId + '"]');
  if (!contentNode) return;
  const tokens = answer.split(/(\s+)/);
  let acc = "";
  for (let i = 0; i < tokens.length; i++) {
    if (stopRequested) break;
    acc += tokens[i];
    msg.content = acc;
    contentNode.innerHTML = nxRenderMd(acc) + '<span class="caret"></span>';
    scroll.scrollTop = scroll.scrollHeight;
    await wait(12 + Math.random() * 28);
  }
  if (!stopRequested) contentNode.innerHTML = nxRenderMd(answer);
}

async function streamRealAnswer(msg, run, userText) {
  const scroll = $("messageScroll");
  const contentNode = document.querySelector('.message-content[data-runid="' + run.id + '"]');
  if (!contentNode) return "";
  const pid = state.providerId;
  const p = NX_PROVIDERS[pid];
  const key = canRealInfer() ? keyStored(pid) : null;
  const sys = "You are NEXTRON-X100, an AI orchestration system that routes each request to a specialist team drawn from 100 agents. " +
    "This request was routed to the " + run.departmentLabel + " department. Assigned team: " + run.team.map((a) => a.name).join(", ") + ". " +
    "Answer the user's request directly, completely and in the same language they wrote in. " +
    "Do not mention agents, departments, routing or orchestration. " +
    "Use the conversation history to stay consistent with earlier answers and refer back to them when useful. " +
    (run.department === "visual" ? "End with a concise text-to-image prompt wrapped exactly like [IMG:your prompt]." : "") +
    (run.department === "coding" ? "If the user asks you to build a website or app, provide the complete code inside a single fenced code block." : "");
  const conv = activeConv();
  const history = (conv && conv.messages || [])
    .filter((m) => m.role === "user" || m.role === "assistant")
    .filter((m) => m.runId !== run.id && (m.content || "").trim())
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content }));
  const messages = [
    { role: "system", content: sys },
  ].concat(history, [{ role: "user", content: userText }]);
  const lastIdx = messages.length - 1;
  const model = key ? (state.model && state.model !== "auto" ? state.model : (p.models && p.models[0])) : null;
  let acc = "";
  contentNode.innerHTML = '<span class="caret"></span>';
  const push = (delta) => {
    if (stopRequested) return;
    acc += delta;
    msg.content = acc;
    contentNode.innerHTML = nxRenderMd(acc) + '<span class="caret"></span>';
    scroll.scrollTop = scroll.scrollHeight;
  };
  if (state.webSearch && run.department !== "visual" && NX_ENGINE.api.webSearchRelevant(userText)) {
    const context = await NX_ENGINE.api.webSearch(userText);
    if (context) {
      run._webContext = context;
      messages[lastIdx] = {
        role: "user",
        content: "Question: " + userText + "\n\nUse the web search results below to answer accurately, and mention specific facts you found.\n\nWEB SEARCH RESULTS:\n" + context,
      };
    }
  }
  if (NX_ENGINE.api.onProxy()) await NX_ENGINE.api.proxyChat(pid, key, messages, push, model);
  else if (key) await NX_ENGINE.api.streamChat(pid, key, messages, push, model);
  else await NX_ENGINE.api.pollinationsChat(messages, push);
  if (!stopRequested) {
    msg.content = acc;
    contentNode.innerHTML = nxRenderMd(acc);
  }
  return acc;
}

function offlineAnswer(userText, conv) {
  const q = (userText || "").toLowerCase().trim();
  const users = (conv && conv.messages || [])
    .filter((m) => m.role === "user" && (m.content || "").trim())
    .map((m) => m.content.trim());
  const all = users.join(" ");
  let name = null;
  const nm = all.match(/(?:my name is|i am called|call me)\s+([A-Za-z]{2,})/i);
  if (nm) name = nm[1];
  const lastUser = users[users.length - 1] || "";
  if (/what(?:'s| is)? my name|who am i/.test(q)) {
    return name ? "Your name is " + name + ".\n\nI remember it from earlier in our conversation." : "You haven't told me your name yet — what should I call you?";
  }
  if (/what did i (?:say|ask|tell)|what was my (?:last )?(?:question|message)/.test(q)) {
    return "Earlier you asked: \u201c" + lastUser + "\u201d";
  }
  if (name && /my name/.test(q)) {
    return "I remember \u2014 your name is " + name + ".";
  }
  return null;
}

function attachVisualImage(node, prompt) {
  const img = document.createElement("img");
  img.src = NX_ENGINE.api.imageUrl(prompt, 640, 640);
  img.alt = "Generated image";
  img.loading = "lazy";
  img.style.cssText = "width:100%;border-radius:12px;border:1px solid var(--line);margin-top:10px;display:block";
  node.appendChild(img);
}

/* ---------------- work panel ---------------- */
function openWorkPanel(tab) {
  state.workOpen = true;
  if (tab) state.workTab = tab;
  $("workPanel").classList.add("is-open");
  setWorkTab(state.workTab);
  $("previewToggleBtn").classList.toggle("is-active", state.workTab === "preview");
  $("activityToggleBtn").classList.toggle("is-active", state.workTab === "trace");
  save();
}

function closeWorkPanel() {
  state.workOpen = false;
  $("workPanel").classList.remove("is-open");
  $("previewToggleBtn").classList.remove("is-active");
  $("activityToggleBtn").classList.remove("is-active");
  save();
}

function setWorkTab(tab) {
  state.workTab = tab;
  document.querySelectorAll("[data-wtab]").forEach((b) => b.classList.toggle("is-active", b.dataset.wtab === tab));
  $("previewToggleBtn").classList.toggle("is-active", tab === "preview");
  $("activityToggleBtn").classList.toggle("is-active", tab === "trace");
  if (tab === "trace") renderTracePanel();
  else renderPreviewPanel();
  save();
}

function renderTracePanel() {
  const body = $("workPanelBody");
  if (!currentRunEvents.length) {
    body.innerHTML = '<div class="trace-empty"><div>' + icon("activity", 22) +
      "<p>Real routing, fallback, preview, and output events will appear here after you send a message.</p></div></div>";
    return;
  }
  renderTrace(currentRunEvents, -1);
  const run = state.runs[0];
  if (run && run.status === "completed") renderTraceFinal(run);
}

function renderTrace(events, activeIndex) {
  const body = $("workPanelBody");
  if (!events.length) { renderTracePanel(); return; }
  const list = el('<div class="trace-list"></div>');
  events.forEach((e, i) => {
    const done = activeIndex === -1 || i <= activeIndex;
    const node = el(
      '<div class="trace-event ' + (done ? "is-done" : "") + '">' +
        '<span class="trace-dot"></span><span>' + nowTime() + "</span>" +
        "<div><strong>" + esc(e.agent) + " — " + esc(e.title) + "</strong><small>" + esc(e.detail) + "</small></div>" +
      "</div>"
    );
    list.appendChild(node);
  });
  body.innerHTML = "";
  body.appendChild(list);
  body.scrollTop = body.scrollHeight;
}

function updateTraceActive(i) {
  const list = $("workPanelBody").querySelector(".trace-list");
  if (!list) return;
  const nodes = list.querySelectorAll(".trace-event");
  if (i === -1) {
    nodes.forEach((n) => { n.classList.add("is-done"); n.classList.remove("is-running"); });
  } else {
    nodes.forEach((n, j) => { n.classList.toggle("is-done", j <= i); n.classList.toggle("is-running", j === i); });
  }
  $("workPanelBody").scrollTop = $("workPanelBody").scrollHeight;
}

function renderTraceFinal(run) {
  const body = $("workPanelBody");
  const list = body.querySelector(".trace-list");
  if (!list) return;
  const summary = el(
    '<div class="run-summary">' +
      "<strong>Run " + run.status + " · Score " + run.score + "/10</strong>" +
      "<p>Department " + esc(run.departmentLabel) + " · " + run.teamCount + " agents · " + fmtDur(run.durationMs) + " wall time.</p>" +
      '<div class="summary-row">' +
        "<span>" + icon("users", 12) + " " + run.teamCount + " specialists</span>" +
        "<span>" + icon("shield", 12) + " Quality gate passed</span>" +
        "<span>" + icon("check", 12) + " Supreme Judge approved</span>" +
      "</div>" +
    "</div>"
  );
  list.appendChild(summary);
  body.scrollTop = body.scrollHeight;
}

function renderPreview(run, answer) {
  state.lastPreview = { run: run, answer: answer };
  renderPreviewPanel();
}

function renderPreviewPanel() {
  const body = $("workPanelBody");
  const p = state.lastPreview;
  if (!p) {
    body.innerHTML = '<div class="preview-empty"><div>' + icon("monitor", 26) +
      "<strong>No website artifact yet</strong>" +
      "<p>After a run completes, its live artifact appears here — rendered and isolated from the network.</p>" +
      "<small>Preview code is isolated and network access is blocked.</small></div></div>";
    return;
  }
  const doc = NX_ENGINE.previewDoc(p.run, p.answer);
  const view = el(
    '<div class="preview-view">' +
      '<div class="preview-toolbar"><div><span class="preview-status is-live"></span><strong>PREVIEW READY · ' + esc(p.run.departmentLabel.toUpperCase()) + "</strong></div>" +
      '<button id="previewRefresh">' + icon("refresh-cw", 12) + " Refresh website preview</button></div>" +
      '<iframe class="website-preview" title="Website preview" sandbox="allow-scripts" srcdoc=""></iframe>' +
    "</div>"
  );
  const frame = view.querySelector("iframe");
  frame.srcdoc = doc;
  view.querySelector("#previewRefresh").addEventListener("click", () => { frame.srcdoc = doc; });
  body.innerHTML = "";
  body.appendChild(view);
}

/* ---------------- Agent Lab ---------------- */
function renderAgents(root) {
  root.innerHTML = "";
  const page = el(
    '<div class="content-page"><div class="agent-page-wrap">' +
      '<div class="page-heading"><div><span>SPECIALIST REGISTRY</span><h1>Agent Lab</h1><p>100 focused agents across 10 departments — routed automatically by Boss Agent.</p></div>' +
      '<div class="agent-lab-actions"><span class="count-badge">' + NX_AGENTS.length + " SPECIALISTS</span>" +
      '<button class="agent-connect-btn" id="agentConnectBtn">' + icon("plug", 13) + " Connect AI provider</button></div></div>" +
      '<div class="agent-compute-strip" id="agentComputeStrip">' +
        '<div class="agent-compute-strip__icon">' + icon(hasProvider() && !isDemo() ? provider().icon : "sparkles", 15) + "</div>" +
        '<div><span>COMPUTE PROVIDER</span><strong id="agentComputeName">' + esc(provider() ? provider().name : "Not connected") + "</strong>" +
        '<p>' + (isDemo() ? "Demo Compute — full pipeline simulated in your browser." : hasProvider() ? provider().name + " connected — key stored locally." : "No provider connected. Paste an API key to enable live inference.") + "</p></div>" +
        '<button class="agent-strip-action" id="agentStripAction">' + (hasProvider() ? "Change" : "Connect") + "</button>" +
      "</div>" +
      '<div class="filter-row"><label>' + icon("search", 14) + '<input type="search" id="agentSearch" placeholder="Search agents" aria-label="Search agents"/></label>' +
      '<select id="agentDept" aria-label="Department filter"><option value="">All departments</option></select></div>' +
      '<div class="agent-grid" id="agentGrid"></div>' +
    "</div></div>"
  );
  root.appendChild(page);
  page.querySelector("#agentConnectBtn").addEventListener("click", () => navigate("settings"));
  page.querySelector("#agentStripAction").addEventListener("click", () => navigate("settings"));
  const deptSel = page.querySelector("#agentDept");
  NX_DEPARTMENT_ORDER.forEach((d) => {
    const o = el("<option value='" + d + "'>" + esc(NX_DEPARTMENTS[d].label) + "</option>");
    deptSel.appendChild(o);
  });
  const apply = () => {
    const q = page.querySelector("#agentSearch").value.toLowerCase();
    const dept = deptSel.value;
    const grid = page.querySelector("#agentGrid");
    grid.innerHTML = "";
    NX_AGENTS.filter((a) => (!q || a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)) && (!dept || a.department === dept))
      .forEach((a) => {
        const card = el(
          '<article class="agent-card">' +
            '<div class="agent-card__top"><span>' + a.id + "</span>" +
            '<button class="' + (state.followed.includes(a.id) ? "is-on" : "") + '" data-agent="' + a.id + '"><i></i>' + (state.followed.includes(a.id) ? "Following" : "Follow") + "</button></div>" +
            '<div class="agent-avatar">' + initials(a.name) + "</div>" +
            "<h2>" + esc(a.name) + "</h2><p>" + esc(a.desc) + "</p>" +
            "<small>" + esc(NX_DEPARTMENTS[a.department].label) + "</small>" +
          "</article>"
        );
        card.querySelector("button").addEventListener("click", (e) => {
          e.stopPropagation();
          const i = state.followed.indexOf(a.id);
          if (i >= 0) state.followed.splice(i, 1); else state.followed.push(a.id);
          save();
          const b = card.querySelector("button");
          b.classList.toggle("is-on");
          b.textContent = state.followed.includes(a.id) ? "Following" : "Follow";
        });
        grid.appendChild(card);
      });
    if (!grid.children.length) {
      grid.appendChild(el('<div class="empty-state" style="grid-column:1/-1"><strong>No agents match</strong><p>Try a different search term or department.</p></div>'));
    }
  };
  page.querySelector("#agentSearch").addEventListener("input", apply);
  deptSel.addEventListener("change", apply);
  apply();
}

/* ---------------- Cloud Brain ---------------- */
function renderBrain(root, param) {
  root.innerHTML = "";
  const page = el(
    '<div class="content-page"><div class="brain-page">' +
      '<div class="page-heading brain-heading"><div><span>UNIVERSAL COMPUTE</span><h1>Cloud Brain</h1><p>Private remote inference and media storage, paired to your local core.</p></div>' +
      '<span class="count-badge">' + NX_CLOUD_BRAIN.length + " SERVICES</span></div>" +
      '<button class="beginner-banner ' + (state.brainStepsOpen ? "is-active" : "") + '" id="beginnerBanner">' +
        "<span>" + icon("sparkles", 20) + "</span>" +
        "<div><strong>New to NEXTRON?</strong><p>Four guided steps. One valid provider is enough to start chatting.</p></div>" +
        icon("chevron-down", 16) + "</button>" +
      '<div class="beginner-steps" id="beginnerSteps" ' + (state.brainStepsOpen ? "" : 'style="display:none"') + ">" +
        "<span>1. Open your provider account</span><span>2. Create an API key</span><span>3. Paste it into NEXTRON</span><span>4. Start orchestrating</span>" +
      "</div>" +
      '<div class="free-tier-note">' + icon("zap", 13) + "<p><strong>Free access can have request, token, or daily limits.</strong> Availability and limits can change. NEXTRON reports provider errors honestly and never enables paid models by default.</p></div>" +
      '<div class="cloud-provider-grid" id="cloudGrid"></div>' +
    "</div></div>"
  );
  root.appendChild(page);
  page.querySelector("#beginnerBanner").addEventListener("click", () => {
    state.brainStepsOpen = !state.brainStepsOpen;
    page.querySelector("#beginnerBanner").classList.toggle("is-active", state.brainStepsOpen);
    page.querySelector("#beginnerSteps").style.display = state.brainStepsOpen ? "" : "none";
    save();
  });
  const grid = page.querySelector("#cloudGrid");
  NX_CLOUD_BRAIN.forEach((c) => {
    const card = el(
      '<article class="cloud-card ' + (c.recommended ? "is-recommended" : "") + '">' +
        '<div class="cloud-card__head"><div class="cloud-provider-icon">' + icon(c.icon, 18) + "</div><div>" +
          (c.recommended ? "<small>RECOMMENDED</small>" : "<small>" + c.tag + "</small>") +
          "<h2>" + esc(c.name) + "</h2><p>" + esc(c.tag) + "</p></div></div>" +
        '<p class="provider-description">' + esc(c.desc) + "</p>" +
        '<div class="provider-button-row"><button class="connect-brain" data-provider="' + c.id + '">Connect</button>' +
        '<button class="open-site" data-url="https://' + (c.id === "cloudflare" ? "dash.cloudflare.com" : c.id === "cloudinary" ? "cloudinary.com" : "build.nvidia.com") + '">' + icon("external-link", 12) + " Open official website</button></div>" +
      "</article>"
    );
    card.querySelector(".connect-brain").addEventListener("click", () => {
      if (c.id === "nvidia") { state.providerId = "nvidia"; save(); toast(c.name + " connected (simulated)."); }
      else navigate("settings", c.id);
      renderProviderChip();
    });
    card.querySelector(".open-site").addEventListener("click", () => confirmExternal(c.name, card.querySelector(".open-site").dataset.url));
    grid.appendChild(card);
  });
}

/* ---------------- Activity ---------------- */
function renderActivity(root) {
  root.innerHTML = "";
  const page = el(
    '<div class="content-page"><div class="activity-page">' +
      '<div class="page-heading"><div><span>RUN HISTORY</span><h1>Activity</h1><p>Every orchestration run, recorded by the backend and replayable.</p></div>' +
      '<span class="count-badge">' + state.runs.length + " RUNS</span></div>" +
      '<div class="run-list" id="runList"></div>' +
    "</div></div>"
  );
  root.appendChild(page);
  const list = page.querySelector("#runList");
  if (!state.runs.length) {
    list.appendChild(el('<div class="empty-state"><div>' + icon("activity", 26) + '</div><strong>No runs yet</strong><p>Send a message in Chats and the full orchestration trace will be recorded here.</p></div>'));
    return;
  }
  state.runs.forEach((r) => {
    const card = el(
      '<article class="run-card ' + (r.status === "running" ? "is-running" : "") + '">' +
        '<div class="run-card__head"><strong>' + esc(r.title) + '</strong><span class="run-status ' + r.status + '">' + r.status + "</span></div>" +
        '<div class="run-card__meta"><span>' + icon("clock", 12) + " " + fmtWhen(r.createdAt) + "</span><span>" + icon("bar-chart", 12) + " " + fmtDur(r.durationMs) + "</span><span>" + icon("users", 12) + " " + r.teamCount + " agents</span><span>" + icon("check", 12) + " " + r.score + "/10</span></div>" +
        '<div class="run-card__tags"><small>' + esc(r.departmentLabel) + "</small><small>Boss Agent</small></div>" +
        '<button data-replay="' + r.id + '">' + icon("rotate-cw", 11) + " Replay trace</button>" +
      "</article>"
    );
    card.querySelector("button").addEventListener("click", () => replayRun(r));
    list.appendChild(card);
  });
}

function renderActivityIfOpen() {
  if (currentPage === "activity") renderActivity($("pageRoot"));
}

function replayRun(r) {
  currentRunEvents = r.events || [];
  currentRunAnswer = r.answer || "";
  state.lastPreview = { run: r, answer: r.answer || "" };
  openWorkPanel("trace");
  setWorkTab("trace");
  renderTrace(currentRunEvents, currentRunEvents.length);
  const fake = { status: r.status, score: r.score, departmentLabel: r.departmentLabel, teamCount: r.teamCount, durationMs: r.durationMs };
  renderTraceFinal(fake);
}

/* ---------------- Compute settings ---------------- */
function renderSettings(root, param) {
  root.innerHTML = "";
  const page = el(
    '<div class="content-page"><div class="model-page">' +
      '<div class="page-heading"><div><span>LOCAL AND CLOUD</span><h1>Compute settings</h1><p>Connect one AI provider. No model request will be sent until a provider is connected.</p></div>' +
      '<button class="refresh-button" id="refreshStatus">' + icon("refresh-cw", 13) + " Refresh status</button></div>" +
      '<div id="providerList"></div>' +
      '<div class="compute-mode-card">' +
        "<div><span>UNIVERSAL COMPUTE</span><h2>Compute mode</h2><p>Boss Agent routes around the policy of your selected mode.</p></div>" +
        '<div class="mode-options" id="modeOptions"></div>' +
      "</div>" +
      '<div class="setup-steps" id="setupSteps"></div>' +
      '<div class="model-list" id="modelList"></div>' +
    "</div></div>"
  );
  root.appendChild(page);

  page.querySelector("#refreshStatus").addEventListener("click", () => {
    toast("Provider status refreshed — " + (provider() ? provider().name + " ready." : "no provider connected."));
  });

  const list = page.querySelector("#providerList");
  const order = ["demo", "gemini", "groq", "openrouter", "nvidia", "ollama", "cloudinary"];
  order.forEach((id) => {
    const p = NX_PROVIDERS[id];
    const connected = state.providerId === id;
    const hasKey = !!keyStored(id);
    const card = el(
      '<div class="provider-card ' + (connected || hasKey ? "is-ready" : "") + '" data-pid="' + id + '">' +
        '<div class="provider-card__icon">' + icon(p.icon, 22) + "</div>" +
        "<div>" +
          (connected
            ? "<span>" + icon("check", 11) + " CONNECTED</span>"
            : hasKey
              ? "<span>" + icon("key-round", 11) + " KEY SAVED</span>"
              : "<span>" + (p.recommended ? "RECOMMENDED" : "AVAILABLE") + "</span>") +
          (p.webNote && !NX_ENGINE.api.onProxy() ? "<span class='provider-card__webnote'>" + icon("shield", 10) + " BROWSER: NOT SUPPORTED</span>" : "") +
          "<h2>" + esc(p.name) + "</h2><p>" + esc(p.desc) + "</p>" +
        "</div></div>"
    );
    card.classList.toggle("is-selected", param === id || (param == null && state.providerId === id));
    card.addEventListener("click", () => navigate("settings", id));
    list.appendChild(card);
  });

  renderProviderDetail(page, param);
  renderModeOptions(page);
  renderSetupSteps(page);
  renderModelList(page);
}

function renderProviderDetail(page, param) {
  const detail = el('<div id="providerDetail"></div>');
  page.querySelector("#providerList").after(detail);
  const pid = param || state.providerId || null;
  if (!pid) {
    detail.innerHTML = '<div class="provider-message">' + icon("circle-alert", 12) + ' Connect a provider below to begin. <strong>Demo Compute</strong> is pre-connected — you can start instantly.</div>';
    return;
  }
  const p = NX_PROVIDERS[pid];
  if (!p) {
    detail.innerHTML = '<div class="provider-message">' + icon("circle-alert", 12) + " " + esc(pid) + " is a Cloud Brain service — wire it up here when available. It can still route to a connected compute provider today.</div>";
    return;
  }
  const connected = state.providerId === pid && (pid === "demo" || !!keyStored(pid));
  let html = "";
  if (pid === "demo") {
    html += `<div class="connected-provider"><div><span>${icon("check", 11)} CONNECTED</span><strong>Demo Compute — simulated orchestration</strong><small>All pipeline steps run in your browser. No key, no cost, instant.</small></div></div>`;
    html += `<div class="provider-footer-actions"><button class="primary-action" data-connect="demo">${icon("zap", 11)} Use Demo Compute</button></div>`;
  } else if (connected) {
    html += `<div class="connected-provider"><div><span>${icon("check", 11)} CONNECTED</span><strong>${esc(p.name)}</strong><small>${esc(maskKey(keyStored(pid)))} · credentials stored locally on this device.</small></div></div>`;
    html += `<div class="provider-footer-actions"><button data-retest="1">${icon("refresh-cw", 11)} Test</button><button class="danger-button" data-disconnect="${pid}">${icon("trash", 11)} Disconnect</button></div>`;
  } else {
    if (p.webNote && !NX_ENGINE.api.onProxy()) {
      html += `<div class="provider-warning">${icon("circle-alert", 12)} ${esc(p.webNote)}</div>`;
    }
    html += "<ol class='provider-instructions'>";
    p.steps.forEach((s) => {
      html += "<li><strong>" + esc(s.title) + "</strong> — " + esc(s.body) + "</li>";
    });
    html += "</ol>";
    if (p.fields) {
      p.fields.forEach((f) => {
        const label = f.replace(/_/g, " ");
        html += `<div class="key-entry"><label for="field-${f}">${esc(label)}</label><div><input type="password" id="field-${f}" placeholder="Enter ${esc(label)}" autocomplete="off"/></div></div>`;
      });
      html += `<div class="provider-footer-actions"><button class="test-connection" data-test="${pid}" disabled>Test connection</button></div>`;
    } else {
      html += `<div class="key-entry"><label for="key-${pid}">API key</label><div><input type="password" id="keyInput" placeholder="Paste your API key" autocomplete="off"/><button data-togglekey="1" aria-label="Show API key">${icon("eye", 12)}</button><button class="test-connection" data-test="${pid}" disabled>Test connection</button></div></div>`;
    }
    html += `<label class="billing-consent"><input type="checkbox" id="billingConsent"/><span>I understand provider limits and my provider account's billing terms may apply. Paid model selection stays disabled.</span></label>`;
    html += `<div class="paid-warning">${icon("shield", 11)} Only create API keys on the provider's official website. NEXTRON will never ask for your provider password. <button data-ext="${esc(extUrl(pid))}" style="background:none;border:0;color:#9db2ff;cursor:pointer;font-size:8px;padding:0">Open official website</button></div>`;
  }
  detail.innerHTML = html;
  bindProviderDetail(detail);
}

function extUrl(id) {
  return { gemini: "https://aistudio.google.com/apikey", ollama: "https://ollama.com", openrouter: "https://openrouter.ai/keys", nvidia: "https://build.nvidia.com" }[id] || "https://" + id + ".com";
}

function maskKey(k) {
  if (k && typeof k === "object") return "Credentials saved";
  return k && k.length > 4 ? "••••••••" + k.slice(-4) : "••••••••";
}

function keyStored(id) {
  return (state.keys && state.keys[id]) || "";
}

function canRealInfer() {
  if (!state.providerId || state.providerId === "demo") return false;
  const k = keyStored(state.providerId);
  if (!k) return false;
  const p = NX_PROVIDERS[state.providerId];
  return !!(p && p.endpoint);
}

function describeApiError(pid, err) {
  const name = (NX_PROVIDERS[pid] && NX_PROVIDERS[pid].name) || pid || "Provider";
  const msg = (err && err.message) || "request failed";
  if (/failed to fetch|load failed|networkerror/i.test(msg)) {
    if (pid === "nvidia" && !NX_ENGINE.api.onProxy()) return name + " can't be reached from a web browser (NVIDIA blocks CORS). Deploy on Vercel to use it via the /api proxy.";
    return name + " couldn't be reached — check your network or that the provider allows browser requests.";
  }
  if (/401|403/.test(msg)) return name + " rejected the key — " + msg;
  return name + " error — " + msg;
}

function openConfirmDialog(title, body, onConfirm) {
  const backdrop = $("dialogBackdrop");
  backdrop.hidden = false;
  backdrop.innerHTML = "";
  const d = el(
    '<div class="official-dialog">' + icon("circle-alert", 26) +
      "<h2>" + esc(title) + "</h2>" +
      "<p>" + esc(body) + "</p>" +
      '<div><button id="dlgCancel">Cancel</button><button class="danger-button" id="dlgConfirm">' + icon("trash", 12) + " Disconnect</button></div>" +
    "</div>"
  );
  backdrop.appendChild(d);
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeDialog(); });
  d.querySelector("#dlgCancel").addEventListener("click", closeDialog);
  d.querySelector("#dlgConfirm").addEventListener("click", () => { closeDialog(); onConfirm(); });
}

function bindProviderDetail(detail) {
  const keyInput = detail.querySelector("#keyInput");
  const billing = detail.querySelector("#billingConsent");
  const test = detail.querySelector("[data-test]");
  const pid = test ? test.dataset.test : null;
  const pDef = pid ? NX_PROVIDERS[pid] : null;
  const fieldInputs = pDef && pDef.fields ? pDef.fields.map((f) => detail.querySelector("#field-" + f)).filter(Boolean) : [];
  const readFields = () => {
    const o = {};
    if (pDef && pDef.fields) pDef.fields.forEach((f, i) => { const el2 = fieldInputs[i]; o[f] = el2 ? el2.value.trim() : ""; });
    return o;
  };
  const refreshTest = () => {
    if (!test) return;
    const keyOk = keyInput ? keyInput.value.trim().length >= 8 : fieldInputs.length ? fieldInputs.every((el2) => el2.value.trim().length > 0) : true;
    test.disabled = !keyOk || (billing ? !billing.checked : false);
  };
  if (keyInput) keyInput.addEventListener("input", refreshTest);
  fieldInputs.forEach((el2) => el2.addEventListener("input", refreshTest));
  if (billing) billing.addEventListener("change", refreshTest);

  const conn = detail.querySelector("[data-connect]");
  if (conn) conn.addEventListener("click", () => {
    const id = conn.dataset.connect;
    state.providerId = id;
    state.model = "auto";
    save();
    toast(id === "demo" ? "Demo Compute enabled — instant orchestration." : provider().name + " connected (simulated).");
    renderProviderChip();
    renderPage("settings", id);
  });

  if (test && pid) test.addEventListener("click", async () => {
    const key = keyInput ? keyInput.value.trim() : "";
    test.disabled = true;
    test.innerHTML = icon("loader", 12) + " Testing connection…";
    if (pDef && pDef.endpoint) {
      try {
        await NX_ENGINE.api.test(pid, key);
      } catch (err) {
        toast(describeApiError(pid, err));
        test.innerHTML = "Test connection";
        refreshTest();
        return;
      }
    } else {
      await wait(700 + Math.random() * 700);
    }
    state.keys = Object.assign({}, state.keys, { [pid]: pDef && pDef.fields ? readFields() : key });
    state.providerId = pid;
    state.model = "auto";
    save();
    toast("Connected successfully — " + provider().name + " is ready.");
    renderProviderChip();
    renderPage("settings", pid);
  });

  const retest = detail.querySelector("[data-retest]");
  if (retest) retest.addEventListener("click", async () => {
    retest.disabled = true;
    const original = retest.innerHTML;
    retest.innerHTML = icon("loader", 12) + " Testing…";
    await wait(600 + Math.random() * 500);
    toast("Connected successfully — " + provider().name + " is ready.");
    retest.disabled = false;
    retest.innerHTML = original;
  });

  const tk = detail.querySelector("[data-togglekey]");
  if (tk && keyInput) tk.addEventListener("click", () => {
    const show = keyInput.type === "password";
    keyInput.type = show ? "text" : "password";
    tk.innerHTML = icon(show ? "eye-off" : "eye", 12);
  });

  const disc = detail.querySelector("[data-disconnect]");
  if (disc) disc.addEventListener("click", () => {
    const pid2 = disc.dataset.disconnect;
    const name = NX_PROVIDERS[pid2] ? NX_PROVIDERS[pid2].name : "provider";
    openConfirmDialog("Disconnect " + name + "?", "The locally stored API key will be permanently removed from this device.", () => {
      if (state.keys && state.keys[pid2]) delete state.keys[pid2];
      if (state.providerId === pid2) state.providerId = null;
      save();
      toast(name + " disconnected and local credential deleted.");
      renderProviderChip();
      renderPage("settings", null);
    });
  });

  const ext = detail.querySelector("[data-ext]");
  if (ext) ext.addEventListener("click", () => confirmExternal("provider", ext.dataset.ext));
}

function renderModeOptions(page) {
  const wrap = page.querySelector("#modeOptions");
  wrap.innerHTML = "";
  NX_COMPUTE_MODES.forEach((m) => {
    const disabled = m.id === "X-LOCAL" || m.id === "X-REMOTE";
    const b = el(
      '<button class="' + (state.computeMode === m.id ? "is-selected" : "") + '" ' + (disabled ? "disabled" : "") + '>' +
        "<strong>" + m.name + "</strong><small>" + m.tag + "</small>" +
        (disabled ? "<small>Coming later</small>" : "<small>" + m.desc + "</small>") +
      "</button>"
    );
    if (!disabled) b.addEventListener("click", () => {
      state.computeMode = m.id;
      save();
      renderPage("settings");
      toast("Compute mode set to " + m.id + ".");
    });
    wrap.appendChild(b);
  });
}

function renderSetupSteps(page) {
  const p = provider();
  const wrap = page.querySelector("#setupSteps");
  if (!p) { wrap.innerHTML = '<h2>Setup steps</h2><p style="color:#92918a;font-size:10px">Connect a provider to see its setup steps.</p>'; return; }
  const steps = p.steps || [];
  wrap.innerHTML = "<h2>How to connect " + esc(p.name) + "</h2>" +
    "<ol>" + steps.map((s, i) => '<li><span>' + (i + 1) + '</span><div><strong>' + esc(s.title) + "</strong><p>" + esc(s.body) + "</p></div></li>").join("") + "</ol>";
}

function renderModelList(page) {
  const wrap = page.querySelector("#modelList");
  const p = provider();
  const models = p && p.models ? p.models : ["simulated-1", "simulated-2", "simulated-3"];
  wrap.innerHTML = "<h2>Available models</h2>" +
    models.map((m, i) =>
      '<div><span class="model-dot ' + (i === 0 ? "" : "is-muted") + '"></span>' +
      '<strong class="model-row-name">' + esc(m) + "</strong><span>" + (i === 0 ? "Primary" : "Fallback") + "</span><small>" + esc(p ? p.name : "Simulated") + "</small></div>"
    ).join("");
}

/* ---------------- dialog ---------------- */
function confirmExternal(name, url) {
  const backdrop = $("dialogBackdrop");
  backdrop.hidden = false;
  backdrop.innerHTML = "";
  const d = el(
    '<div class="official-dialog">' + icon("external-link", 26) +
      "<h2>You are leaving NEXTRON-X100</h2>" +
      "<p>Opening the provider's official website:</p>" +
      "<strong>" + esc(url) + "</strong>" +
      "<small>Only create API keys on the provider's official website. NEXTRON will never ask for your provider password.</small>" +
      '<div><button id="dlgCancel">Cancel</button><button class="primary-action" id="dlgOpen">' + icon("external-link", 12) + " Continue to NEXTRON</button></div>" +
    "</div>"
  );
  backdrop.appendChild(d);
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeDialog(); });
  d.querySelector("#dlgCancel").addEventListener("click", closeDialog);
  d.querySelector("#dlgOpen").addEventListener("click", () => { window.open(url, "_blank", "noopener"); closeDialog(); });
}

function closeDialog() {
  const backdrop = $("dialogBackdrop");
  backdrop.hidden = true;
  backdrop.innerHTML = "";
}

/* ---------------- toast ---------------- */
let toastTimer = null;
function toast(msg) {
  const t = el('<div class="toast">' + esc(msg) + "</div>");
  document.body.appendChild(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 2800);
}

/* ---------------- init ---------------- */
function injectIcons() {
  document.querySelectorAll("[data-icon]").forEach((btn) => {
    const name = btn.dataset.icon;
    if (!name) return;
    const size = /icon-control|sidebar-toggle|mobile-nav-button|mobile-close|work-panel-close/.test(btn.className) ? 18 : 16;
    btn.prepend(el(icon(name, size)));
  });
}

function init() {
  injectIcons();
  bindShell();
  $("appShell").classList.toggle("is-sidebar-collapsed", state.collapsed);
  renderProviderChip();
  renderConversationList();
  if (state.workOpen) {
    $("workPanel").classList.add("is-open");
    setWorkTab(state.workTab);
  }
  renderPage(currentPage);
}

document.addEventListener("DOMContentLoaded", init);
