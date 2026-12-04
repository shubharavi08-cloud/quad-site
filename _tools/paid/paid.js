// QUAD Academy paid-access client helper (ES module). Set WORKER after deploying the Worker.
export const WORKER = "https://qa-access.YOUR-SUBDOMAIN.workers.dev";
export const deviceId = () => { let d = localStorage.getItem("qa_dev"); if (!d) { d = crypto.randomUUID(); localStorage.setItem("qa_dev", d); } return d; };
const hdr = async user => ({ authorization: "Bearer " + await user.getIdToken(), "x-device-id": deviceId(), "content-type": "application/json" });
export const myCourses = async user => (await fetch(WORKER + "/api/me", { headers: await hdr(user) })).json();
export async function lessonHtml(user, course, n) { const r = await fetch(`${WORKER}/api/lesson/${course}/${n}`, { headers: await hdr(user) }); if (r.status === 402) throw new Error("PAY"); if (r.status === 401) throw new Error("SIGNED_OUT"); return r.text(); }
export async function buy(user, course) {
  const o = await (await fetch(WORKER + "/api/order", { method: "POST", headers: await hdr(user), body: JSON.stringify({ course }) })).json();
  if (!o.orderId) throw new Error("order failed");
  await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://checkout.razorpay.com/v1/checkout.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  return new Promise((ok, no) => new window.Razorpay({ key: o.keyId, amount: o.amount, currency: "INR", order_id: o.orderId, name: "QUAD Academy by OSH", description: course,
    prefill: { email: o.email }, theme: { color: "#139fb3" }, handler: () => ok(true), modal: { ondismiss: () => no(new Error("closed")) } }).open());
}
