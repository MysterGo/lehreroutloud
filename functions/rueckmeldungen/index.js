// Lesebereich für Rückmeldungen: lehreroutloud.de/rueckmeldungen/
// Passwort als Secret in Cloudflare: Pages-Projekt → Einstellungen → Variablen und Geheimnisse,
// Name RUECKMELDUNG_PASSWORT. Ohne Secret bleibt die Seite zu.

const COOKIE = "rm_zugang";
const PFAD = "/rueckmeldungen";
const ARTEN = { verbesserung: "Verbesserung", wunsch: "Tool-Wunsch" };

async function token(secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("rueckmeldungen-v1"));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function gleich(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function cookieWert(request) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]+)"));
  return m ? m[1] : "";
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function seite(inhalt, status = 200, extra = {}) {
  return new Response(`<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Rückmeldungen</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#2a5cad">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap">
<style>
*{box-sizing:border-box}
body{margin:0;background:#eef2f6;color:#1c2633;font:16px/1.5 Figtree,system-ui,-apple-system,sans-serif}
.wrap{max-width:760px;margin:0 auto;padding:28px 16px 56px}
a.back{color:#5e6b7b;font-weight:600;text-decoration:none}
h1{margin:14px 0 4px;font-size:32px;font-weight:800}
.leer,.unter{color:#5e6b7b}
.filter{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
.filter a{padding:6px 14px;border-radius:999px;background:#fff;border:1px solid #d8dee6;color:#1c2633;text-decoration:none;font-weight:600;font-size:14px}
.filter a.an{background:#2a5cad;border-color:#2a5cad;color:#fff}
.karte{background:#fff;border:1px solid #d8dee6;border-radius:14px;padding:14px 16px;margin-bottom:10px}
.kopf{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px;color:#5e6b7b}
.tag{font-weight:700;padding:2px 10px;border-radius:999px}
.verbesserung{background:#e4ecf8;color:#2a5cad}.wunsch{background:#fdecdf;color:#c2410c}
.text{margin:8px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
.kopf form{margin-left:auto}
.kopf button{font:inherit;font-size:13px;border:0;background:none;color:#b42318;cursor:pointer;font-weight:600}
.login{max-width:380px;margin:12vh auto 0;background:#fff;border:1px solid #d8dee6;border-radius:20px;padding:28px}
.login input{width:100%;font:inherit;font-size:18px;padding:12px 14px;border:2px solid #d8dee6;border-radius:12px}
.login button{width:100%;margin-top:12px;font:inherit;font-weight:700;font-size:17px;padding:12px;border:0;border-radius:12px;background:#2a5cad;color:#fff;cursor:pointer}
.fehler{color:#b42318;font-weight:600}
</style></head><body><div class="wrap">${inhalt}</div></body></html>`, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", ...extra },
  });
}

function login(fehler, status = 200) {
  return seite(`<form class="login" method="post" action="${PFAD}">
<h1 style="margin-top:0">Rückmeldungen</h1>
<input type="hidden" name="aktion" value="anmelden">
<input name="passwort" type="password" autocomplete="current-password" placeholder="Passwort" aria-label="Passwort" required autofocus>
${fehler ? `<p class="fehler">${fehler}</p>` : ""}
<button type="submit">Öffnen</button></form>`, status);
}

async function liste(env, filter) {
  const eintraege = [];
  let cursor;
  do {
    const r = await env.RUECKMELDUNGEN.list({ cursor, limit: 1000 });
    const werte = await Promise.all(r.keys.map(k => env.RUECKMELDUNGEN.get(k.name, "json")));
    r.keys.forEach((k, i) => werte[i] && eintraege.push({ key: k.name, ...werte[i] }));
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor && eintraege.length < 3000);
  const zahl = a => eintraege.filter(e => e.art === a).length;
  const sichtbar = filter ? eintraege.filter(e => e.art === filter) : eintraege;
  const fmt = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Berlin" });
  const knopf = (f, name, n) => `<a href="${PFAD}${f ? "?art=" + f : ""}" class="${filter === f ? "an" : ""}">${name} (${n})</a>`;
  return seite(`<a class="back" href="/tools/">← Tools</a>
<h1>Rückmeldungen</h1>
<div class="filter">${knopf("", "Alle", eintraege.length)}${knopf("verbesserung", "Verbesserungen", zahl("verbesserung"))}${knopf("wunsch", "Tool-Wünsche", zahl("wunsch"))}</div>
${sichtbar.length ? sichtbar.map(e => `<div class="karte"><div class="kopf">
<span class="tag ${esc(e.art)}">${esc(ARTEN[e.art] || e.art)}</span>${e.tool ? `<b>${esc(e.tool)}</b>` : ""}<span>${esc(fmt.format(new Date(e.zeit)))}</span>
<form method="post" action="${PFAD}${filter ? "?art=" + filter : ""}" onsubmit="return confirm('Löschen?')"><input type="hidden" name="aktion" value="loeschen"><input type="hidden" name="key" value="${esc(e.key)}"><button>Löschen</button></form>
</div><p class="text">${esc(e.text)}</p></div>`).join("") : `<p class="leer">Noch keine Rückmeldungen.</p>`}`);
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const secret = (env.RUECKMELDUNG_PASSWORT || "").trim();
  if (!secret) return seite(`<h1>Rückmeldungen</h1><p class="unter">Noch nicht eingerichtet: Secret RUECKMELDUNG_PASSWORT fehlt.</p>`, 503);
  if (!env.RUECKMELDUNGEN) return seite(`<h1>Rückmeldungen</h1><p class="unter">Noch nicht eingerichtet: KV-Bindung RUECKMELDUNGEN fehlt.</p>`, 503);
  const erwartet = await token(secret);
  const drin = gleich(cookieWert(request), erwartet);
  const art = url.searchParams.get("art");
  const filter = ARTEN[art] ? art : "";

  if (request.method === "POST") {
    const form = await request.formData();
    const aktion = form.get("aktion");
    if (aktion === "anmelden") {
      if (!gleich(String(form.get("passwort") || "").trim(), secret)) {
        await new Promise(r => setTimeout(r, 800));
        return login("Das Passwort stimmt leider nicht.", 401);
      }
      return new Response(null, { status: 303, headers: {
        Location: PFAD, "Cache-Control": "no-store",
        "Set-Cookie": `${COOKIE}=${erwartet}; Path=${PFAD}; Max-Age=${90 * 86400}; HttpOnly; Secure; SameSite=Strict`,
      } });
    }
    if (aktion === "loeschen" && drin) {
      const key = String(form.get("key") || "");
      if (/^\d{13}-[a-f0-9]{8}$/.test(key)) await env.RUECKMELDUNGEN.delete(key);
      return new Response(null, { status: 303, headers: { Location: PFAD + url.search, "Cache-Control": "no-store" } });
    }
  }
  if (!drin) return login("");
  return liste(env, filter);
}
