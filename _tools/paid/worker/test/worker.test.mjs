import test from "node:test"; import assert from "node:assert/strict";
import w, { hmacHex, verifySignature, newEnrolment, isActive, registerDevice, deviceOk, noteOpened, DAYS } from "../src/index.js";
const kv = () => { const m = new Map(); return { get: async k => m.get(k) ?? null, put: async (k, v) => void m.set(k, v), m }; };
test("signature accepts good, rejects bad/missing", async () => {
  const s = await hmacHex("sec", "body"); assert.ok(await verifySignature("sec", "body", s));
  assert.ok(!await verifySignature("sec", "body2", s)); assert.ok(!await verifySignature("sec", "body", null)); assert.ok(!await verifySignature("other", "body", s));
});
test("enrolment lasts 365 days, then inactive; early renewal stacks", () => {
  const t = 1e12, e = newEnrolment("u", "a@b.c", "c", t); assert.equal(e.expiresAt, t + DAYS * 864e5);
  assert.ok(isActive(e, t + 364 * 864e5)); assert.ok(!isActive(e, t + 366 * 864e5));
  assert.equal(newEnrolment("u", "a@b.c", "c", t + 10 * 864e5, e).expiresAt, e.expiresAt + DAYS * 864e5);
});
test("max 2 devices, newest login signs the oldest out", async () => {
  const k = kv(); await registerDevice(k, "u", "A", 1); await registerDevice(k, "u", "B", 2); await registerDevice(k, "u", "C", 3);
  assert.ok(!await deviceOk(k, "u", "A")); assert.ok(await deviceOk(k, "u", "B")); assert.ok(await deviceOk(k, "u", "C"));
});
test("webhook: valid payment creates enrolment once; bad signature rejected; short amount ignored", async () => {
  const env = { KV: kv(), RAZORPAY_WEBHOOK_SECRET: "wh", FIREBASE_PROJECT: "p" };
  const mk = async (amt, id) => { const b = JSON.stringify({ event: "payment.captured", payload: { payment: { entity: { id, amount: amt, notes: { uid: "u1", email: "a@b.c", course: "nios-maths-211" } } } } });
    return new Request("https://x/api/webhook", { method: "POST", body: b, headers: { "x-razorpay-signature": await hmacHex("wh", b) } }); };
  assert.equal((await w.fetch(await mk(99900, "pay_1"), env)).status, 200); assert.ok(env.KV.m.has("enr:u1:nios-maths-211"));
  const first = env.KV.m.get("enr:u1:nios-maths-211"); await w.fetch(await mk(99900, "pay_1"), env); assert.equal(env.KV.m.get("enr:u1:nios-maths-211"), first);
  const env2 = { KV: kv(), RAZORPAY_WEBHOOK_SECRET: "wh" }; await w.fetch(await mk(100, "pay_2"), env2); assert.ok(!env2.KV.m.has("enr:u1:nios-maths-211"));
  const bad = new Request("https://x/api/webhook", { method: "POST", body: "{}", headers: { "x-razorpay-signature": "nope" } }); assert.equal((await w.fetch(bad, env)).status, 400);
});
test("lesson without token is refused", async () => { assert.equal((await w.fetch(new Request("https://x/api/lesson/nios-maths-211/5"), { KV: kv(), FIREBASE_PROJECT: "p" })).status, 401); });
test("opened lessons are counted once each", async () => {
  const k = kv(); assert.equal(await noteOpened(k, "u", "c", 4), 1); assert.equal(await noteOpened(k, "u", "c", 4), 1); assert.equal(await noteOpened(k, "u", "c", 5), 2);
});
