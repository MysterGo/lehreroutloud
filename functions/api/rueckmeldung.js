// Nimmt Rückmeldungen von der Tools-Seite an und speichert sie im KV-Speicher.
// Cloudflare: Pages-Projekt → Einstellungen → Bindungen → KV-Namespace, Variablenname RUECKMELDUNGEN.
// Gespeichert werden nur Art, Tool, Text und Datum. Keine IP, keine Namen, keine Cookies.

const ARTEN = { verbesserung: "Verbesserung", wunsch: "Tool-Wunsch" };
const MAX = 1500;

function antwort(status, daten) {
  return new Response(JSON.stringify(daten), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.RUECKMELDUNGEN) return antwort(503, { ok: false, fehler: "Speicher fehlt" });
  let d;
  try { d = await request.json(); } catch { return antwort(400, { ok: false }); }
  // Honigtopf-Feld: echte Menschen lassen es leer
  if (d.web) return antwort(200, { ok: true });
  const art = ARTEN[d.art] ? d.art : "";
  const text = String(d.text || "").trim().slice(0, MAX);
  const tool = String(d.tool || "").trim().slice(0, 60);
  if (!art || text.length < 3) return antwort(400, { ok: false, fehler: "Text fehlt" });
  const jetzt = Date.now();
  // Schlüssel so, dass die neuesten zuerst gelistet werden
  const key = String(9e12 - jetzt).padStart(13, "0") + "-" + crypto.randomUUID().slice(0, 8);
  await env.RUECKMELDUNGEN.put(key, JSON.stringify({ art, tool, text, zeit: new Date(jetzt).toISOString() }));
  return antwort(200, { ok: true });
}

export function onRequest() {
  return antwort(405, { ok: false });
}
