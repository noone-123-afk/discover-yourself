const OWNER_EMAIL = "one497303@gmail.com";
const ALLOWED_ORIGIN = "https://noone-123-afk.github.io";
const MAX_PDF_BASE64 = 18_000_000;

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin || ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (origin !== ALLOWED_ORIGIN) return json({ error: "origin_not_allowed" }, 403, ALLOWED_ORIGIN);
    if (request.method === "OPTIONS") return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin"
      }
    });
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, origin);
    if (!env.RESEND_API_KEY) return json({ error: "email_service_not_configured" }, 503, origin);

    let payload;
    try {
      const length = Number(request.headers.get("Content-Length") || 0);
      if (length > 20_000_000) return json({ error: "request_too_large" }, 413, origin);
      payload = await request.json();
    } catch {
      return json({ error: "invalid_json" }, 400, origin);
    }
    if (payload?.consent !== true) return json({ error: "consent_required" }, 400, origin);
    if (typeof payload.turnstileToken !== "string" || !payload.turnstileToken) return json({ error: "human_verification_required" }, 400, origin);
    if (typeof payload.pdfBase64 !== "string" || payload.pdfBase64.length > MAX_PDF_BASE64 || !payload.pdfBase64.startsWith("JVBERi0")) {
      return json({ error: "invalid_pdf" }, 400, origin);
    }

    const verifyForm = new FormData();
    verifyForm.append("secret", env.TURNSTILE_SECRET_KEY || "");
    verifyForm.append("response", payload.turnstileToken);
    const remoteIp = request.headers.get("CF-Connecting-IP");
    if (remoteIp) verifyForm.append("remoteip", remoteIp);
    let verifyResult;
    try {
      const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: verifyForm });
      verifyResult = await verifyResponse.json();
    } catch {
      return json({ error: "human_verification_unavailable" }, 502, origin);
    }
    if (!env.TURNSTILE_SECRET_KEY || verifyResult?.success !== true || verifyResult?.hostname !== "noone-123-afk.github.io") {
      return json({ error: "human_verification_failed" }, 403, origin);
    }

    const cleanName = String(payload.name || "Assessment participant").replace(/[<>\r\n]/g, "").slice(0, 100).replace(/&/g, "&amp;");
    const requestId = String(payload.requestId || crypto.randomUUID()).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 100);
    const language = payload.language === "en" ? "en" : "ar";
    const subject = language === "en"
      ? "Completed self-exploration workbook"
      : "كتاب الاستكشاف الذاتي المكتمل";
    const html = language === "en"
      ? `<p>A completed self-exploration workbook was generated for <strong>${cleanName}</strong>.</p><p>The attached PDF contains personal questionnaire responses and reflection material. Handle it confidentially.</p>`
      : `<p>تم إنشاء كتاب الاستكشاف الذاتي للمشارك/ة: <strong>${cleanName}</strong>.</p><p>يتضمن ملف PDF المرفق إجابات شخصية ومواد للتأمل؛ يرجى التعامل معه بسرية.</p>`;
    const filename = `discover-yourself-${requestId.slice(0, 24)}.pdf`;

    let emailResponse;
    try {
      emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `workbook-${requestId}`
        },
        body: JSON.stringify({
          from: "Discover Yourself <onboarding@resend.dev>",
          to: [OWNER_EMAIL],
          subject,
          html,
          attachments: [{ filename, content: payload.pdfBase64 }]
        })
      });
    } catch {
      return json({ error: "email_provider_unavailable" }, 502, origin);
    }
    const result = await emailResponse.json().catch(() => ({}));
    if (!emailResponse.ok) return json({ error: "email_rejected", detail: result?.message || result?.name || "Resend rejected the request" }, 502, origin);
    return json({ ok: true, id: result.id || null }, 200, origin);
  }
};
