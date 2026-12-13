// Passwortschutz pro Kurs unter „Klassen & Kurse“.
// Die Übersicht /kurse/ ist offen. Jeder Kursordner /kurse/<kurs>/ hat ein eigenes
// Passwort. Es steht NICHT im Code, sondern als Secret in Cloudflare
// (Pages-Projekt → Einstellungen → Variablen und Geheimnisse):
//   /kurse/bio-lk/  →  KURS_PASSWORT_BIO_LK
//   /kurse/bio-gk/  →  KURS_PASSWORT_BIO_GK
// Name = KURS_PASSWORT_ + Ordnername in Großbuchstaben, Bindestrich wird Unterstrich.
// Wird ein Passwort geändert, sind alle bisherigen Anmeldungen für diesen Kurs ungültig.
// Ein Kurs ohne Secret bleibt zu.

const COOKIE = "kurs_zugang";
const TAGE = 60;

async function token(secret, kurs) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("kurs-zugang-v1:" + kurs));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function gleich(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function cookieWert(request) {
  const c = request.headers.get("Cookie") || "";
  const m = c.match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]+)"));
  return m ? m[1] : "";
}

function sichererPfad(p, basis) {
  return typeof p === "string" && p.startsWith(basis) ? p : basis;
}

// Anzeigename auf der Passwortseite (neuen Kurs hier ergänzen)
const KURSNAMEN = { "bio-lk": "Bio LK", "bio-gk": "Bio GK" };
function kursName(kurs) {
  return KURSNAMEN[kurs] || kurs;
}

function loginSeite(kurs, ziel, fehler, status = 200) {
  const basis = `/kurse/${kurs}/`;
  const name = kursName(kurs);
  const html = `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${name} – Anmeldung</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#2a5cad">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#eef2f6;color:#1c2633;font:17px/1.5 Figtree,system-ui,-apple-system,sans-serif}
.karte{width:100%;max-width:380px;background:#fff;border:1px solid #d8dee6;border-radius:20px;padding:28px;box-shadow:0 16px 40px -24px rgba(28,38,51,.5)}
.tuer{width:56px;height:56px;border-radius:14px;background:#f6e7d8;color:#9a5a24;display:grid;place-items:center;margin-bottom:14px}
h1{margin:0 0 4px;font-size:26px;font-weight:800}
p{margin:0 0 18px;color:#5e6b7b}
input{width:100%;font:inherit;font-size:20px;padding:14px 16px;border:2px solid #d8dee6;border-radius:12px;outline:none;letter-spacing:.08em}
input:focus{border-color:#2a5cad}
button{width:100%;margin-top:12px;font:inherit;font-weight:700;font-size:18px;padding:14px;border:0;border-radius:12px;background:#2a5cad;color:#fff;cursor:pointer}
.fehler{color:#b42318;font-weight:600;margin:10px 0 0}
a{display:inline-block;margin-top:18px;color:#5e6b7b;font-weight:600;text-decoration:none}
</style></head>
<body><form class="karte" method="post" action="${basis}anmelden">
<div class="tuer"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17"/><path d="M3 21h18"/><circle cx="15" cy="12.5" r=".9" fill="currentColor"/></svg></div>
<h1>${name}</h1>
<p>Bitte gib das Kurspasswort ein, das du im Unterricht bekommen hast.</p>
<input type="hidden" name="ziel" value="${ziel.replace(/"/g, "&quot;")}">
<input name="passwort" type="password" autocomplete="current-password" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="Passwort" aria-label="Passwort" required autofocus>
${fehler ? `<p class="fehler">${fehler}</p>` : ""}
<button type="submit">Eintreten</button>
<a href="/kurse/">← Klassen &amp; Kurse</a>
</form></body></html>`;
  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const m = url.pathname.match(/^\/kurse\/([a-z0-9-]+)(\/.*)?$/);
  // Übersicht /kurse/ und alles außerhalb eines Kursordners ist offen
  if (!m || m[1] === "index.html") return next();
  const kurs = m[1];
  const rest = m[2] || "";
  const basis = `/kurse/${kurs}/`;

  const secret = (env["KURS_PASSWORT_" + kurs.toUpperCase().replace(/-/g, "_")] || "").trim().toUpperCase();
  if (!secret) {
    return loginSeite(kurs, basis, "Dieser Kurs ist noch nicht freigeschaltet.", 503);
  }
  const erwartet = await token(secret, kurs);

  // Anmeldung absenden
  if (rest === "/anmelden") {
    if (request.method !== "POST") return Response.redirect(url.origin + basis, 303);
    const form = await request.formData();
    const ziel = sichererPfad(form.get("ziel"), basis);
    const eingabe = String(form.get("passwort") || "").trim().toUpperCase();
    if (!gleich(eingabe, secret)) {
      await new Promise(r => setTimeout(r, 800)); // bremst Durchprobieren etwas
      return loginSeite(kurs, ziel, "Das Passwort stimmt leider nicht.", 401);
    }
    return new Response(null, {
      status: 303,
      headers: {
        Location: ziel,
        "Set-Cookie": `${COOKIE}=${erwartet}; Path=${basis}; Max-Age=${TAGE * 86400}; HttpOnly; Secure; SameSite=Lax`,
        "Cache-Control": "no-store",
      },
    });
  }

  if (gleich(cookieWert(request), erwartet)) {
    const res = await next();
    const neu = new Response(res.body, res);
    neu.headers.set("Cache-Control", "private, no-store");
    neu.headers.set("X-Robots-Tag", "noindex");
    return neu;
  }

  return loginSeite(kurs, sichererPfad(url.pathname + url.search, basis), "");
}
