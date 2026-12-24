// src/index.js
var TO = "goistambul@goistambul.com";
var FROM = { email: "bookings@goistambul.com", name: "Go \u0130stambul Website" };
var index_default = {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("method", { status: 405 });
    let b;
    try {
      b = await request.json();
    } catch {
      return new Response("bad json", { status: 400 });
    }
    const msg = { to: TO, from: FROM, subject: String(b.subject || "New booking request").slice(0, 200), text: String(b.text || "").slice(0, 2e4) };
    if (b.replyTo && /^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(b.replyTo)) msg.replyTo = b.replyTo;
    try {
      const r = await env.EMAIL.send(msg);
      return Response.json({ ok: true, id: r && r.messageId });
    } catch (e) {
      return Response.json({ ok: false, code: e && e.code, error: String(e && e.message || e) }, { status: 502 });
    }
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
