import { getStore } from "@netlify/blobs";

const DEFAULTS = {
  phone: "",
  message: "Salam! Bu məhsulla maraqlanıram:\n{ad} ({kod})\nQiymət: {qiymet}\n{link}",
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const sameText = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

export default async (req) => {
  const store = getStore("unitek");

  if (req.method === "GET") {
    const saved = await store.get("settings", { type: "json" });
    return json({ ...DEFAULTS, ...(saved || {}) });
  }

  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const adminPassword = Netlify.env.get("ADMIN_PASSWORD");
  if (!adminPassword) return json({ error: "ADMIN_PASSWORD təyin edilməyib" }, 500);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Yanlış sorğu" }, 400); }

  if (!sameText(body.password, adminPassword)) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: "Şifrə yanlışdır" }, 401);
  }
  if (body.checkOnly) return json({ ok: true });

  const phone = String(body.phone || "").replace(/\D/g, "");
  const message = String(body.message || "").trim();
  if (phone && (phone.length < 9 || phone.length > 15)) return json({ error: "Nömrə düzgün deyil" }, 400);
  if (!message || message.length > 1000) return json({ error: "Mesaj boş və ya çox uzundur" }, 400);

  const settings = { phone, message, updatedAt: new Date().toISOString() };
  await store.setJSON("settings", settings);
  return json({ ok: true, settings });
};

export const config = { path: "/api/settings" };
