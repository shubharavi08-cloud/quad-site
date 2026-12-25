// QUAD Academy paid-access Worker (Cloudflare free plan + KV). No secrets in this file.
// Secrets (set by Shubha in Cloudflare): RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
// Binding: KV (namespace QA). Vars: FIREBASE_PROJECT, ALLOWED_ORIGIN
export const PRICES = { "nios-maths-211": 49900, "nios-science-212": 49900, "nios-english-202": 49900, "nios-ai-assistant": 99900 }; // paise (INR 499 per Secondary subject; AI Assistant 999)
export const FREE_LESSONS = { "nios-maths-211": [1] };
export const DAYS = 365, MAX_DEVICES = 2;
import MEMBERS_HTML from "./library-members.js";
export const OWNERS = ["shubharavi08@gmail.com"]; // always allowed; add more in env OWNER_EMAILS (comma separated)
const enc = new TextEncoder();
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const json = (o, s = 200, env) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", ...cors(env) } });
const cors = env => ({ "access-control-allow-origin": env?.ALLOWED_ORIGIN || "https://quadacademy.org", "access-control-allow-headers": "authorization,content-type,x-device-id", "access-control-allow-methods": "GET,POST,OPTIONS", vary: "origin" });

export async function hmacHex(secret, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg)))].map(b => b.toString(16).padStart(2, "0")).join("");
}
export async function verifySignature(secret, body, sig) {
  if (!sig) return false; const want = await hmacHex(secret, body);
  if (want.length !== sig.length) return false; let d = 0; for (let i = 0; i < want.length; i++) d |= want.charCodeAt(i) ^ sig.charCodeAt(i); return d === 0;
}
let jwks, jwksAt = 0;
export async function verifyFirebaseToken(token, env, now = Date.now()) {
  const [h, p, s] = (token || "").split("."); if (!s) throw new Error("bad token");
  const head = JSON.parse(new TextDecoder().decode(b64u(h))), pay = JSON.parse(new TextDecoder().decode(b64u(p)));
  if (pay.aud !== env.FIREBASE_PROJECT || pay.iss !== "https://securetoken.google.com/" + env.FIREBASE_PROJECT) throw new Error("wrong project");
  if (pay.exp * 1000 < now || !pay.sub) throw new Error("expired");
  if (!jwks || now - jwksAt > 3600e3) { jwks = (await (await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")).json()).keys; jwksAt = now; }
  const jwk = jwks.find(k => k.kid === head.kid); if (!jwk) throw new Error("unknown key");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64u(s), enc.encode(h + "." + p))) throw new Error("bad signature");
  return { uid: pay.sub, email: (pay.email || "").toLowerCase(), verified: pay.email_verified !== false };
}
export function isActive(e, now = Date.now()) { return !!e && e.expiresAt > now; }
export function newEnrolment(uid, email, course, now = Date.now(), prev = null) {
  const start = prev && isActive(prev, now) ? prev.expiresAt : now; // renewing early adds time after current expiry
  return { uid, email, course, paidAt: now, expiresAt: start + DAYS * 864e5 };
}
export async function registerDevice(kv, uid, deviceId, now = Date.now()) {
  let l = JSON.parse(await kv.get("dev:" + uid) || "[]").filter(d => d.id !== deviceId);
  l.push({ id: deviceId, at: now }); l.sort((a, b) => a.at - b.at); while (l.length > MAX_DEVICES) l.shift(); // newest wins, oldest signed out
  await kv.put("dev:" + uid, JSON.stringify(l)); return l;
}
export async function deviceOk(kv, uid, deviceId) { return JSON.parse(await kv.get("dev:" + uid) || "[]").some(d => d.id === deviceId); }
const mark = (html, email) => html.replace("</body>", `<div style="position:fixed;inset:0;pointer-events:none;z-index:99;display:flex;align-items:center;justify-content:center;opacity:.06;font:700 28px sans-serif;transform:rotate(-24deg);color:#000">${email.replace(/[<>&]/g, "")}</div></body>`);

export default {
  async fetch(req, env) {
    const url = new URL(req.url), path = url.pathname;
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(env) });
    try {
      if (path === "/api/webhook" && req.method === "POST") {
        const body = await req.text();
        if (!await verifySignature(env.RAZORPAY_WEBHOOK_SECRET, body, req.headers.get("x-razorpay-signature"))) return json({ error: "bad signature" }, 400, env);
        const ev = JSON.parse(body); const pay = ev.payload?.payment?.entity; const n = pay?.notes || {};
        if (["payment.captured", "order.paid"].includes(ev.event) && n.uid && PRICES[n.course] && pay.amount >= PRICES[n.course]) {
          if (await env.KV.get("pay:" + pay.id)) return json({ ok: true, dup: true }, 200, env); // same payment never counts twice
          const k = `enr:${n.uid}:${n.course}`, prev = JSON.parse(await env.KV.get(k) || "null");
          await env.KV.put(k, JSON.stringify(newEnrolment(n.uid, n.email, n.course, Date.now(), prev))); await env.KV.put("pay:" + pay.id, "1");
        }
        return json({ ok: true }, 200, env);
      }
      const auth = (req.headers.get("authorization") || "").replace(/^Bearer /, "");
      const me = await verifyFirebaseToken(auth, env);
      if (path === "/api/order" && req.method === "POST") {
        const { course } = await req.json(); if (!PRICES[course]) return json({ error: "unknown course" }, 400, env);
        const r = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { "content-type": "application/json", authorization: "Basic " + btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET) },
          body: JSON.stringify({ amount: PRICES[course], currency: "INR", receipt: (me.uid + "_" + course).slice(0, 40), notes: { uid: me.uid, email: me.email, course } }) });
        const o = await r.json(); if (!r.ok) return json({ error: "order failed" }, 502, env);
        return json({ orderId: o.id, keyId: env.RAZORPAY_KEY_ID, amount: o.amount, email: me.email, course }, 200, env);
      }
      if (path === "/api/me") {
        const dev = req.headers.get("x-device-id"); if (dev) await registerDevice(env.KV, me.uid, dev);
        const out = []; for (const c of Object.keys(PRICES)) { const e = JSON.parse(await env.KV.get(`enr:${me.uid}:${c}`) || "null"); if (e) out.push({ course: c, expiresAt: e.expiresAt, active: isActive(e) }); }
        return json({ email: me.email, enrolments: out }, 200, env);
      }
      if (path === "/api/library") { // members-only library (labs, courses, NIOS/OSH videos, PDFs): owner or any active paid enrolment
        const owners = [...OWNERS, ...String(env.OWNER_EMAILS || "").toLowerCase().split(",").map(x => x.trim()).filter(Boolean)];
        let ok = me.verified && owners.includes(me.email);
        if (!ok) for (const c of Object.keys(PRICES)) if (isActive(JSON.parse(await env.KV.get(`enr:${me.uid}:${c}`) || "null"))) { ok = true; break; }
        if (!ok) return json({ error: "members only" }, 402, env);
        return new Response(MEMBERS_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store", ...cors(env) } });
      }
      const m = path.match(/^\/api\/lesson\/([a-z0-9-]+)\/(\d+)$/);
      if (m) {
        const [, course, n] = m, free = (FREE_LESSONS[course] || []).includes(+n);
        if (!free) {
          const e = JSON.parse(await env.KV.get(`enr:${me.uid}:${course}`) || "null");
          if (!isActive(e)) return json({ error: "no active access" }, 402, env);
          if (!await deviceOk(env.KV, me.uid, req.headers.get("x-device-id") || "")) return json({ error: "signed out on this device" }, 401, env);
        }
        const html = await env.KV.get(`lesson:${course}:${n}`); if (!html) return json({ error: "not found" }, 404, env);
        return new Response(mark(html, me.email), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store", ...cors(env) } });
      }
      return json({ error: "not found" }, 404, env);
    } catch (e) { return json({ error: String(e.message || e) }, 401, env); }
  }
};
