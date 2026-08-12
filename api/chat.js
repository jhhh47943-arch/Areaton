/* Vercel serverless proxy: /api/chat
 * Streams AI completions server-side so browser CORS and free-tier rate limits
 * are bypassed. Accepts POST JSON { provider, key, model, messages } and streams
 * NDJSON lines back: {"d":"delta"} for content, {"e":"message"} for errors.
 * Server-side env key fallback: NX_<PROVIDER>_KEY or <PROVIDER>_API_KEY.
 */

const PROVIDER_CONF = {
  gemini: {
    base: "https://generativelanguage.googleapis.com/v1beta/models",
    defaultModel: "gemini-2.0-flash",
  },
  groq: {
    url: "https://api.groq.com/openai/v1/chat/completions",
    defaultModel: "llama-3.3-70b-versatile",
  },
  openrouter: {
    url: "https://openrouter.ai/api/v1/chat/completions",
    defaultModel: "openai/gpt-4o-mini",
  },
  nvidia: {
    url: "https://integrate.api.nvidia.com/v1/chat/completions",
    defaultModel: "meta/llama-3.3-70b-instruct",
  },
  pollinations: {
    url: "https://text.pollinations.ai/openai",
    defaultModel: "openai",
  },
};

function resolveKey(provider, key) {
  if (key) return key;
  const up = provider.toUpperCase();
  return process.env["NX_" + up + "_KEY"] || process.env[up + "_API_KEY"] || "";
}

async function upstreamStream(url, init, parse, emit) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 60000);
  try {
    const res = await fetch(url, { ...init, signal: ac.signal });
    if (!res.ok) {
      let text = "";
      try { text = (await res.text()).slice(0, 300); } catch (e) {}
      throw new Error("upstream " + res.status + (text ? ": " + text : ""));
    }
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, idx).trim();
        buf = buf.slice(idx + 1);
        if (!line) continue;
        const delta = parse(line);
        if (delta) emit(delta);
      }
    }
  } finally {
    clearTimeout(timer);
  }
}

function openaiParse(line) {
  if (line.indexOf("data:") !== 0) return "";
  const payload = line.slice(5).trim();
  if (!payload || payload === "[DONE]") return "";
  try {
    const j = JSON.parse(payload);
    const d = j.choices && j.choices[0] && j.choices[0].delta;
    return (d && d.content) || "";
  } catch (e) {
    return "";
  }
}

function geminiParse(line) {
  if (line.indexOf("data:") !== 0) return "";
  const payload = line.slice(5).trim();
  if (!payload || payload === "[DONE]") return "";
  try {
    const j = JSON.parse(payload);
    const cand = j.candidates && j.candidates[0];
    const text = cand && cand.content && cand.content.parts && cand.content.parts[0] && cand.content.parts[0].text;
    return text || "";
  } catch (e) {
    return "";
  }
}

function toOpenAIMessages(messages) {
  const sys = [];
  const rest = [];
  for (const m of messages || []) {
    if (!m || typeof m.content !== "string") continue;
    if (m.role === "system") sys.push(m.content);
    else rest.push({ role: m.role === "assistant" ? "assistant" : "user", content: m.content });
  }
  return { sys: sys.join("\n\n"), rest };
}

async function chatOpenAI({ provider, key, model, messages, emit }) {
  const conf = PROVIDER_CONF[provider];
  const m = model || conf.defaultModel;
  const { sys, rest } = toOpenAIMessages(messages);
  const body = {
    model: m,
    messages: rest,
    stream: true,
    temperature: 0.7,
    max_tokens: 2048,
  };
  if (sys) body.system = sys;
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer " + key,
  };
  await upstreamStream(conf.url, { method: "POST", headers, body: JSON.stringify(body) }, openaiParse, emit);
}

async function chatGemini({ key, model, messages, emit }) {
  const conf = PROVIDER_CONF.gemini;
  const m = model || conf.defaultModel;
  const { sys, rest } = toOpenAIMessages(messages);
  const contents = rest.map((r) => ({ role: r.role === "assistant" ? "model" : "user", parts: [{ text: r.content }] }));
  const body = {
    contents,
    generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
  };
  if (sys) body.systemInstruction = { parts: [{ text: sys }] };
  const url = conf.base + "/" + m + ":streamGenerateContent?alt=sse&key=" + encodeURIComponent(key);
  await upstreamStream(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }, geminiParse, emit);
}

async function chatPollinations({ key, messages, emit }) {
  const conf = PROVIDER_CONF.pollinations;
  const { sys, rest } = toOpenAIMessages(messages);
  const body = { model: conf.defaultModel, messages: rest, stream: true };
  if (sys) body.system = sys;
  const headers = { "Content-Type": "application/json" };
  if (key) headers.Authorization = "Bearer " + key;
  let lastErr = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      await upstreamStream(conf.url, { method: "POST", headers, body: JSON.stringify(body) }, openaiParse, emit);
      return;
    } catch (e) {
      lastErr = e;
      const retriable = /429|50\d|408|timeout|aborted/i.test((e && e.message) || "");
      if (!retriable || attempt === 3) break;
      await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
    }
  }
  throw lastErr;
}

async function proxyChat({ provider, key, model, messages, emit }) {
  const pid = provider || "pollinations";
  if (!PROVIDER_CONF[pid]) throw new Error("unknown provider: " + pid);
  const k = resolveKey(pid, key);
  const opts = { provider: pid, key: k, model: model || null, messages: messages || [], emit };
  if (pid === "gemini") await chatGemini(opts);
  else if (pid === "pollinations") await chatPollinations(opts);
  else await chatOpenAI(opts);
}

function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.end("method not allowed");
  }
  res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
  let body = "";
  req.on("data", (c) => {
    body += c;
    if (body.length > 1024 * 256) req.destroy();
  });
  req.on("end", async () => {
    let parsed;
    try {
      parsed = JSON.parse(body || "{}");
    } catch (e) {
      res.write(JSON.stringify({ e: "invalid JSON body" }) + "\n");
      return res.end();
    }
    try {
      await proxyChat({
        provider: parsed.provider,
        key: parsed.key,
        model: parsed.model,
        messages: parsed.messages,
        emit: (d) => res.write(JSON.stringify({ d }) + "\n"),
      });
    } catch (e) {
      res.write(JSON.stringify({ e: (e && e.message) || "proxy error" }) + "\n");
    } finally {
      res.end();
    }
  });
  req.on("error", () => res.end());
}

module.exports = handler;
module.exports._proxyChat = proxyChat;
module.exports._PROVIDER_CONF = PROVIDER_CONF;
