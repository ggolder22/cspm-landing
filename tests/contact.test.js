const test = require("node:test");
const assert = require("node:assert/strict");
const { Readable } = require("node:stream");
const V = require("../js/contact-validate.js");

const valid = () => ({
  nombre: "Ana Pérez", empresa: "Metalúrgica SA", cargo: "Jefa de planta", email: "ana@empresa.com.ar",
  telefono: "+54 264 400-0000", sector: "industria-manufacturera", servicio: "diagnostico-ambiental-360",
  mensaje: "Necesitamos un diagnóstico ambiental de la planta antes de una auditoría.", consentimiento: "si",
  website: "", ts: Date.now() - 10000, origen: "/contacto/"
});

test("validación acepta un formulario completo", () => {
  assert.deepEqual(V.validate(V.normalize(valid())), {});
});

test("validación marca campos obligatorios e inválidos", () => {
  const e = V.validate(V.normalize({ email: "no-es-correo", telefono: "abc<script>", sector: "Mal Slug!", mensaje: "corto" }));
  for (const k of ["nombre", "empresa", "cargo", "email", "telefono", "sector", "servicio", "mensaje", "consentimiento"]) assert.ok(e[k], k);
});

test("detección de spam: honeypot y envío demasiado rápido", () => {
  assert.equal(V.isLikelySpam(V.normalize(valid())), false);
  assert.equal(V.isLikelySpam(V.normalize({ ...valid(), website: "http://spam" })), true);
  assert.equal(V.isLikelySpam(V.normalize({ ...valid(), ts: Date.now() - 500 })), true);
  assert.equal(V.isLikelySpam(V.normalize({ ...valid(), ts: 0 })), true);
});

// ---------- Función /api/contact ----------
const handler = require("../api/contact.js");

function call(body, { method = "POST", headers = {} } = {}) {
  const req = Readable.from([Buffer.from(typeof body === "string" ? body : JSON.stringify(body))]);
  req.method = method;
  req.headers = { "content-type": "application/json", origin: "https://www.cspm.com.ar", "x-forwarded-for": "10.0.0." + Math.floor(Math.random() * 250), ...headers };
  return new Promise((resolve) => {
    const res = {
      statusCode: 200, headers: {},
      setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
      end(s) { resolve({ status: this.statusCode, body: JSON.parse(s), headers: this.headers }); }
    };
    handler(req, res);
  });
}

test("API: método no permitido", async () => {
  const r = await call({}, { method: "GET" });
  assert.equal(r.status, 405);
});

test("API: origen ajeno rechazado", async () => {
  const r = await call(valid(), { headers: { origin: "https://evil.example" } });
  assert.equal(r.status, 403);
});

test("API: JSON inválido", async () => {
  const r = await call("{no json");
  assert.equal(r.status, 400);
});

test("API: errores de validación devuelven 422 con detalle", async () => {
  const r = await call({ ...valid(), email: "x" });
  assert.equal(r.status, 422);
  assert.ok(r.body.errors.email);
});

test("API: spam se acepta en silencio sin enviar", async () => {
  let called = false;
  const orig = global.fetch;
  global.fetch = async () => { called = true; return { ok: true }; };
  const r = await call({ ...valid(), website: "bot" });
  global.fetch = orig;
  assert.equal(r.status, 200);
  assert.equal(called, false);
});

test("API: sin configuración responde 503 (nunca simula éxito)", async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  const r = await call(valid());
  assert.equal(r.status, 503);
  assert.equal(r.body.ok, false);
});

test("API: con configuración envía a Resend con reply_to del cliente", async () => {
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_FROM_EMAIL = "CSPM Web <web@cspm.com.ar>";
  let sent;
  const orig = global.fetch;
  global.fetch = async (url, opts) => { sent = { url, body: JSON.parse(opts.body), auth: opts.headers.Authorization }; return { ok: true, status: 200 }; };
  const r = await call(valid());
  global.fetch = orig;
  assert.equal(r.status, 200);
  assert.equal(sent.url, "https://api.resend.com/emails");
  assert.equal(sent.auth, "Bearer test-key");
  assert.equal(sent.body.reply_to, "ana@empresa.com.ar");
  assert.deepEqual(sent.body.to, ["ggolder@cspm.com.ar"]);
  assert.ok(!/<script/i.test(sent.body.html));
});

test("API: error del proveedor devuelve 502", async () => {
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_FROM_EMAIL = "web@cspm.com.ar";
  const orig = global.fetch;
  global.fetch = async () => ({ ok: false, status: 500 });
  const r = await call(valid());
  global.fetch = orig;
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  assert.equal(r.status, 502);
});
