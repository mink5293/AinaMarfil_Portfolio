/* =========================================================
   Visit counter + likes for the footer (Vercel serverless function).

   GET  /api/stats                 -> { visits, likes }
   POST /api/stats?action=visit    -> counts one visit (pages send this once per browser session)
   POST /api/stats?action=like     -> adds one like
   POST /api/stats?action=unlike   -> takes one like back

   Storage: Upstash Redis, connected to the project in Vercel (Storage -> Upstash for Redis).
   Connecting it adds the KV_REST_API_URL / KV_REST_API_TOKEN environment variables, which this
   reads (UPSTASH_REDIS_REST_* and prefixed names work too). Only two numbers are stored:
   no IP addresses, cookies or other visitor data.
   ========================================================= */

// prefixed with the site name, so this database can be shared with another site without mixing counts
const KEYS = { visits: "ainamarfil:visits", likes: "ainamarfil:likes" };

// find the storage settings whatever prefix Vercel gave them when the database was connected:
// the default names first, then any name ending the same way (STORAGE_REST_API_URL, MY_KV_REST_API_URL, ...)
function env(exact, endings) {
  for (const n of exact) if (process.env[n]) return process.env[n];
  const key = Object.keys(process.env).sort().find((k) => endings.some((e) => k.endsWith(e)));
  return key ? process.env[key] : "";
}
const REDIS_URL = env(["KV_REST_API_URL", "UPSTASH_REDIS_REST_URL"], ["_REST_API_URL", "_REDIS_REST_URL"]).replace(/\/+$/, "");
// (the read-only token ends in _READ_ONLY_TOKEN, so it never matches these endings)
const REDIS_TOKEN = env(["KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN"], ["_REST_API_TOKEN", "_REDIS_REST_TOKEN"]);

// run several Redis commands in one request through Upstash's REST pipeline
async function redis(commands) {
  const r = await fetch(REDIS_URL + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + REDIS_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error("Redis HTTP " + r.status);
  return (await r.json()).map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}

const ACTIONS = {
  visit: [["INCR", KEYS.visits]],
  like: [["INCR", KEYS.likes]],
  unlike: [["DECR", KEYS.likes]],
};

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const send = (status, body) => {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(body));
  };

  const action = new URL(req.url, "http://localhost").searchParams.get("action") || "";
  if (req.method === "GET" && action) return send(405, { error: "Use POST to change the counts." });
  if (req.method === "POST" && !ACTIONS[action]) return send(400, { error: "Unknown action." });
  if (req.method !== "GET" && req.method !== "POST") return send(405, { error: "Method not allowed." });
  if (!REDIS_URL || !REDIS_TOKEN) return send(503, { error: "Storage is not connected yet." });

  try {
    const out = await redis([...(ACTIONS[action] || []), ["GET", KEYS.visits], ["GET", KEYS.likes]]);
    const visits = Number(out[out.length - 2]) || 0;
    let likes = Number(out[out.length - 1]) || 0;
    if (likes < 0) { // never show a negative like count
      await redis([["SET", KEYS.likes, "0"]]);
      likes = 0;
    }
    return send(200, { visits, likes });
  } catch (err) {
    console.error("stats:", err.message);
    return send(502, { error: "Could not reach storage." });
  }
};
