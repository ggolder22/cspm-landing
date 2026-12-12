// Función serverless de Vercel: recibe el formulario B2B y lo envía por correo mediante la API HTTP de Resend.
// Sin dependencias. Variables de entorno (configurar en Vercel, nunca en el código):
//   RESEND_API_KEY      — clave de API de Resend (obligatoria)
//   CONTACT_FROM_EMAIL  — remitente en un dominio verificado en Resend, p. ej. "CSPM Web <web@cspm.com.ar>" (obligatoria)
//   CONTACT_TO_EMAIL    — destinatario (opcional; por defecto ggolder@cspm.com.ar)
//   ALLOWED_ORIGINS     — orígenes permitidos separados por coma (opcional; por defecto los de cspm.com.ar)
// Si faltan las obligatorias responde 503 "not_configured": el sitio NO simula un envío exitoso.

const { normalize, validate, isLikelySpam } = require("../js/contact-validate.js");

const DEFAULT_TO = "ggolder@cspm.com.ar";
const DEFAULT_ORIGINS = ["https://www.cspm.com.ar", "https://cspm.com.ar"];
const MAX_BODY = 20 * 1024;

// Límite de frecuencia por IP en memoria. Es best-effort: cada instancia serverless tiene su propia memoria.
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip, now) {
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_HITS;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error("too_large"), { code: 413 });
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { ok: false, error: "method_not_allowed" });
  }

  const allowed = (process.env.ALLOWED_ORIGINS || DEFAULT_ORIGINS.join(",")).split(",").map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.origin;
  const isPreview = origin && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin) && process.env.VERCEL_ENV !== "production";
  if (origin && !allowed.includes(origin) && !isPreview) {
    return send(res, 403, { ok: false, error: "forbidden_origin" });
  }

  if (!String(req.headers["content-type"] || "").includes("application/json")) {
    return send(res, 415, { ok: false, error: "unsupported_media_type" });
  }

  let raw;
  try {
    raw = await readBody(req);
  } catch (err) {
    return send(res, err.code === 413 ? 413 : 400, { ok: false, error: err.code === 413 ? "too_large" : "bad_json" });
  }

  const data = normalize(raw);
  const now = Date.now();

  // Spam: se responde como aceptado para no dar señales al bot, pero no se envía nada.
  if (isLikelySpam(data, now)) return send(res, 200, { ok: true });

  const errors = validate(data);
  if (Object.keys(errors).length) return send(res, 422, { ok: false, error: "validation", errors });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip, now)) return send(res, 429, { ok: false, error: "rate_limited" });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_TO;
  if (!apiKey || !from) {
    console.error("[contact] Falta configurar RESEND_API_KEY o CONTACT_FROM_EMAIL");
    return send(res, 503, { ok: false, error: "not_configured" });
  }

  const rows = [
    ["Nombre", data.nombre], ["Empresa", data.empresa], ["Cargo", data.cargo], ["Correo", data.email],
    ["Teléfono", data.telefono || "—"], ["Sector", data.sector], ["Servicio", data.servicio], ["Página de origen", data.origen || "—"]
  ];
  const html =
    `<h2>Nueva consulta desde cspm.com.ar</h2><table cellpadding="6" style="border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="color:#555"><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join("") +
    `</table><h3>Necesidad</h3><p style="white-space:pre-wrap">${esc(data.mensaje)}</p>` +
    `<p style="color:#777;font-size:12px">Consentimiento de uso de datos: sí · ${new Date(now).toISOString()}</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nNecesidad:\n${data.mensaje}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Consulta web — ${data.empresa} — ${data.servicio}`.slice(0, 200),
        html,
        text
      })
    });
    if (!r.ok) {
      console.error("[contact] Resend respondió", r.status);
      return send(res, 502, { ok: false, error: "provider_error" });
    }
    return send(res, 200, { ok: true });
  } catch (err) {
    console.error("[contact] Error de red con el proveedor", err && err.message);
    return send(res, 502, { ok: false, error: "provider_unreachable" });
  }
};
