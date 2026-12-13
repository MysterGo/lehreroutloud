(function () {
  "use strict";
  const K = window.KLAUSUR;
  const KEY = "biogk-k2-ampel";
  const STATUS = { gruen: "kann ich", gelb: "Komme klar, muss ich aber nochmal vertiefen", rot: "check ich (noch) nicht" };
  const KURZ = { gruen: "Kann ich", gelb: "Nochmal vertiefen", rot: "Check ich noch nicht" };

  let stand = {};
  try { stand = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { stand = {}; }
  const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(stand)); } catch (e) {} };
  // Notizen: eigener Schlüssel, Ampel-Daten bleiben unberührt
  const NKEY = "biogk-k2-notizen";
  let notizen = {};
  try { notizen = JSON.parse(localStorage.getItem(NKEY) || "{}") || {}; } catch (e) { notizen = {}; }
  const nspeichern = () => { try { localStorage.setItem(NKEY, JSON.stringify(notizen)); } catch (e) {} };

  const el = (tag, attrs, html) => {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (html != null) e.innerHTML = html;
    return e;
  };
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  // Alle Karten flach
  const KARTEN = [];
  K.themen.forEach(t => t.gruppen.forEach(g => g.karten.forEach(k => KARTEN.push({ k, g, t }))));

  // ---------- Ansicht: Das kommt vor ----------
  const vThemen = document.getElementById("view-themen");
  function baueThemen() {
    K.themen.forEach(t => {
      const sec = el("section", { class: "thema", style: `--c:var(--${t.farbe});--cs:var(--${t.farbe}s)` });
      const kopf = el("div", { class: "thema-kopf" }, `<span class="nr">${t.nr}</span><h2>${t.titel}</h2>`);
      const punkte = el("span", { class: "punkte", "aria-hidden": "true" });
      t.gruppen.forEach(g => g.karten.forEach(k => punkte.appendChild(el("span", { class: "dot", "data-dot": k.id }))));
      kopf.appendChild(punkte);
      sec.appendChild(kopf);
      if (t.wiederholung) { sec.classList.add("wdh"); sec.appendChild(el("div", { class: "wdh-hinweis" }, "ℹ️ " + t.wiederholung)); }
      t.gruppen.forEach(g => {
        const gd = el("details", { class: "gruppe" });
        gd.appendChild(el("summary", null, `${CHEV}<span>${g.titel}</span>`));
        const gi = el("div", { class: "gruppe-inhalt" });
        g.karten.forEach(k => gi.appendChild(baueKarte(k)));
        gd.appendChild(gi);
        sec.appendChild(gd);
      });
      vThemen.appendChild(sec);
    });
    aktualisiereDots();
  }

  function baueKarte(k) {
    const d = el("details", { class: "karte", id: "karte-" + k.id });
    d.appendChild(el("summary", null, `${CHEV}<span>${k.titel}</span><span class="hatnotiz" data-notiz="${k.id}" title="Notiz vorhanden" hidden>📝</span><span class="dot" data-dot="${k.id}" aria-hidden="true"></span>`));
    const inh = el("div", { class: "karte-inhalt" });
    let gebaut = false;
    d.addEventListener("toggle", () => {
      if (d.open && !gebaut) { gebaut = true; fuelleKarte(k, inh); }
    });
    d.appendChild(inh);
    return d;
  }

  function fuelleKarte(k, inh) {
    const th = (KARTEN.find(x => x.k.id === k.id) || {}).t;
    if (th && th.wiederholung) inh.appendChild(el("div", { class: "wdh-hinweis" }, "ℹ️ " + th.wiederholung));
    inh.appendChild(el("div", { class: "merksatz" }, k.merksatz));

    // Fachbegriffe
    inh.appendChild(el("div", { class: "block-t" }, "Fachbegriffe zum Antippen"));
    const chips = el("div", { class: "chips" });
    const def = el("div", { class: "def", hidden: "" });
    k.begriffe.forEach(([b, text]) => {
      const c = el("button", { class: "chip begriff", "aria-pressed": "false" }, b);
      c.addEventListener("click", () => {
        const an = c.getAttribute("aria-pressed") === "true";
        chips.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", "false"));
        if (an) { def.hidden = true; return; }
        c.setAttribute("aria-pressed", "true");
        def.innerHTML = `<b>${b}</b>${text}`;
        def.hidden = false;
      });
      chips.appendChild(c);
    });
    inh.appendChild(chips);
    inh.appendChild(def);

    // Erklärung
    inh.appendChild(el("div", { class: "block-t" }, "Erklärung"));
    inh.appendChild(el("div", { class: "erkl" }, k.erklaerung));

    // Animation
    if (k.anim && window.ANIM && window.ANIM[k.anim]) {
      inh.appendChild(el("div", { class: "block-t" }, "Zum Ausprobieren"));
      const box = el("div", { class: "anim" });
      inh.appendChild(box);
      try { window.ANIM[k.anim](box); } catch (e) { box.textContent = "Die Animation konnte nicht geladen werden."; }
    }
    if (k.buch) inh.appendChild(el("div", { class: "buch" }, "Zum Nachlesen: " + k.buch));

    // Denk mal
    const dk = el("div", { class: "denk" });
    dk.innerHTML = `<span class="op">Denk mal · ${k.denk.op}</span><p>${k.denk.frage}</p>`;
    const knoepfe = el("div", { class: "steuer" });
    knoepfe.style.display = "flex"; knoepfe.style.gap = "8px"; knoepfe.style.flexWrap = "wrap";
    if (k.denk.tipp) {
      const tb = el("button", { class: "knopf" }, "Tipp");
      const tbox = el("div", { class: "tipp", hidden: "" }, k.denk.tipp);
      tb.addEventListener("click", () => { tbox.hidden = !tbox.hidden; });
      knoepfe.appendChild(tb);
      dk.appendChild(knoepfe); dk.appendChild(tbox);
    }
    const lb = el("button", { class: "knopf prim" }, "Lösung zeigen");
    const lbox = el("div", { class: "loesung", hidden: "" }, k.denk.loesung);
    lb.addEventListener("click", () => { lbox.hidden = !lbox.hidden; lb.textContent = lbox.hidden ? "Lösung zeigen" : "Lösung verbergen"; });
    knoepfe.appendChild(lb);
    if (!k.denk.tipp) dk.appendChild(knoepfe);
    dk.appendChild(lbox);
    inh.appendChild(dk);

    // Ampel
    inh.appendChild(el("div", { class: "block-t" }, "Wie sicher bist du?"));
    const amp = el("div", { class: "ampel", role: "group", "aria-label": "Selbsteinschätzung" });
    ["gruen", "gelb", "rot"].forEach(s => {
      const b = el("button", { class: s, "data-karte": k.id, "data-s": s, "aria-pressed": stand[k.id] === s ? "true" : "false" }, `<span class="dot ${s}"></span>${STATUS[s][0].toUpperCase() + STATUS[s].slice(1)}`);
      b.addEventListener("click", () => setzeStatus(k.id, stand[k.id] === s ? null : s));
      amp.appendChild(b);
    });
    inh.appendChild(amp);

    // Eigene Notizen (eigener Schlüssel, nur auf diesem Gerät)
    inh.appendChild(el("div", { class: "block-t" }, "Meine Notizen"));
    const ta = el("textarea", { class: "notiz", rows: "3", placeholder: "Fragen, Erinnerungen, Links … (nur auf diesem Gerät gespeichert)", "aria-label": "Meine Notizen zu " + k.titel });
    ta.value = notizen[k.id] || "";
    const links = el("div", { class: "notiz-links" });
    const zeigeLinks = () => {
      const urls = (ta.value.match(/https?:\/\/[^\s<>"']+/g) || []);
      links.innerHTML = "";
      urls.forEach(u => { const a = el("a", { href: u, target: "_blank", rel: "noopener" }); a.textContent = "🔗 " + u.replace(/^https?:\/\//, "").slice(0, 60); links.appendChild(a); });
    };
    let t0;
    ta.addEventListener("input", () => {
      clearTimeout(t0);
      t0 = setTimeout(() => { const v = ta.value.trim(); if (v) notizen[k.id] = ta.value; else delete notizen[k.id]; nspeichern(); zeigeLinks(); aktualisiereDots(); }, 400);
    });
    zeigeLinks();
    inh.appendChild(ta); inh.appendChild(links);
  }

  function setzeStatus(id, s) {
    if (s) stand[id] = s; else delete stand[id];
    speichern();
    document.querySelectorAll(`.ampel button[data-karte="${id}"]`).forEach(b => b.setAttribute("aria-pressed", b.dataset.s === s ? "true" : "false"));
    aktualisiereDots();
    if (!document.getElementById("view-stand").hidden) baueStand();
  }

  function aktualisiereDots() {
    document.querySelectorAll("[data-dot]").forEach(d => {
      d.className = "dot" + (stand[d.dataset.dot] ? " " + stand[d.dataset.dot] : "");
    });
    document.querySelectorAll("[data-notiz]").forEach(n => { n.hidden = !(notizen[n.dataset.notiz] || "").trim(); });
  }

  // Öffnet eine Karte aus anderen Ansichten heraus
  function oeffneKarte(id) {
    zeige("themen");
    const d = document.getElementById("karte-" + id);
    if (!d) return;
    d.closest(".gruppe").open = true;
    d.open = true;
    setTimeout(() => d.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }

  // ---------- Ansicht: Mein Stand ----------
  let filter = "alle";
  function baueStand() {
    const v = document.getElementById("view-stand");
    v.innerHTML = "";
    const z = { gruen: 0, gelb: 0, rot: 0, offen: 0 };
    KARTEN.forEach(({ k }) => z[stand[k.id] || "offen"]++);
    const zs = el("div", { class: "zusammen" });
    zs.innerHTML = `<div><b>${z.gruen}</b>kann ich</div><div><b>${z.gelb}</b>nochmal vertiefen</div><div><b>${z.rot}</b>noch nicht</div><div><b>${z.offen}</b>offen</div>`;
    v.appendChild(zs);
    const f = el("div", { class: "filter" });
    [["alle", "Alle"], ["gelbrot", "Nur Gelb und Rot"], ["rot", "Nur Rot"], ["offen", "Noch offen"], ["notiz", "Mit Notiz"]].forEach(([w, t]) => {
      const b = el("button", { class: "chip", "aria-pressed": filter === w ? "true" : "false" }, t);
      b.addEventListener("click", () => { filter = w; baueStand(); });
      f.appendChild(b);
    });
    v.appendChild(f);
    const l = el("div", { class: "liste" });
    const passt = id => {
      const s = stand[id] || "offen";
      if (filter === "alle") return true;
      if (filter === "gelbrot") return s === "gelb" || s === "rot";
      if (filter === "notiz") return !!notizen[id];
      return s === filter;
    };
    let n = 0;
    KARTEN.forEach(({ k, g, t }) => {
      if (!passt(k.id)) return;
      n++;
      const s = stand[k.id];
      const a = el("a", { class: "zeile", href: "#karte-" + k.id }, `<span class="dot ${s || ""}"></span><span>${k.titel}${notizen[k.id] ? " 📝" : ""}</span><small>${t.nr} ${t.titel} · ${g.titel}${s ? "<br>" + KURZ[s] : ""}</small>`);
      a.addEventListener("click", e => { e.preventDefault(); oeffneKarte(k.id); });
      l.appendChild(a);
    });
    if (!n) l.appendChild(el("div", { class: "leer" }, filter === "alle" ? "Noch nichts da." : "Hier ist gerade nichts. Gut so!"));
    v.appendChild(l);
    v.appendChild(el("p", { class: "buch" }, "Deine Einschätzung und deine Notizen werden nur in diesem Browser gespeichert. Niemand sonst sieht sie."));
  }

  // ---------- Ansicht: Glossar ----------
  function baueGlossar() {
    const v = document.getElementById("view-glossar");
    v.innerHTML = "";
    const alle = [];
    KARTEN.forEach(({ k }) => k.begriffe.forEach(([b, d]) => alle.push({ b, d, k })));
    alle.sort((a, b) => a.b.localeCompare(b.b, "de"));
    const s = el("input", { class: "suche", type: "search", placeholder: "Begriff suchen …", "aria-label": "Begriff suchen" });
    const liste = el("div");
    const zeichne = () => {
      const q = s.value.trim().toLowerCase();
      liste.innerHTML = "";
      let letzter = "";
      alle.filter(x => !q || x.b.toLowerCase().includes(q) || x.d.toLowerCase().includes(q)).forEach(x => {
        const bs = x.b[0].toUpperCase().replace(/[¹⁵]/, "#");
        if (bs !== letzter && !q) { liste.appendChild(el("div", { class: "buchst" }, bs)); letzter = bs; }
        const g = el("div", { class: "gl" }, `<b>${x.b}</b><p>${x.d}</p>`);
        const a = el("a", { href: "#karte-" + x.k.id }, "→ " + x.k.titel);
        a.addEventListener("click", e => { e.preventDefault(); oeffneKarte(x.k.id); });
        g.appendChild(a);
        liste.appendChild(g);
      });
      if (!liste.children.length) liste.appendChild(el("div", { class: "leer" }, "Kein Begriff gefunden."));
    };
    s.addEventListener("input", zeichne);
    v.appendChild(s); v.appendChild(liste);
    zeichne();
  }

  // ---------- Ansicht: Mini-Check ----------
  // Fragenstatistik nur lokal: { frageId: { r: richtig, f: falsch } } – eigener Schlüssel, Ampel bleibt unberührt
  const FKEY = "biogk-k2-fragen";
  let fstat = {};
  try { fstat = JSON.parse(localStorage.getItem(FKEY) || "{}") || {}; } catch (e) { fstat = {}; }
  const fspeichern = () => { try { localStorage.setItem(FKEY, JSON.stringify(fstat)); } catch (e) {} };
  const POOL = (window.FRAGEN || []).filter(q => KARTEN.some(x => x.k.id === q.k));
  const themaVon = id => (KARTEN.find(x => x.k.id === id) || {}).t;
  let auswahl = "alle";

  function gewicht(q) {
    const s = fstat[q.id] || { r: 0, f: 0 };
    let w = 1 + 2.5 * s.f - 0.6 * s.r;              // falsch beantwortete kommen öfter
    if (s.zuletzt === "f") w += 2;
    if (!s.r && !s.f) w += 0.5;                      // noch nie gesehene etwas bevorzugen
    return Math.max(0.25, w);
  }
  function ziehe(liste, n) {
    const rest = liste.slice(), out = [];
    while (out.length < n && rest.length) {
      const sum = rest.reduce((a, q) => a + gewicht(q), 0);
      let r = Math.random() * sum, i = 0;
      for (; i < rest.length - 1; i++) { r -= gewicht(rest[i]); if (r <= 0) break; }
      out.push(rest.splice(i, 1)[0]);
    }
    return out;
  }
  const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function baueCheck() {
    const v = document.getElementById("view-check");
    v.innerHTML = "";
    const intro = el("div", { class: "frage" }, `<h3>Mini-Check</h3><p>Zehn zufällige Fragen aus einem Pool von ${POOL.length} Fragen. Freiwillig, ohne Note. Fragen, die du falsch hattest, kommen öfter wieder. Bei jeder Frage gibt es eine Hilfe und die Lösung.</p>`);
    intro.appendChild(el("div", { class: "block-t" }, "Welche Fragen?"));
    const f = el("div", { class: "filter" });
    const opts = [["alle", "Alle Klausurthemen"]].concat(K.themen.map(t => [t.id, t.nr + " " + t.titel + (t.wiederholung ? " (Wiederholung)" : "")]), [["gelbrot", "Meine gelben und roten Punkte"]]);
    opts.forEach(([w, t]) => {
      const b = el("button", { class: "chip", "aria-pressed": auswahl === w ? "true" : "false" }, t);
      b.addEventListener("click", () => { auswahl = w; baueCheck(); });
      f.appendChild(b);
    });
    intro.appendChild(f);
    const kandidaten = POOL.filter(q => auswahl === "alle" ? !(themaVon(q.k) || {}).wiederholung : auswahl === "gelbrot" ? (stand[q.k] === "gelb" || stand[q.k] === "rot") : (themaVon(q.k) || {}).id === auswahl);
    const start = el("button", { class: "knopf prim", style: "margin-top:12px" }, "Los geht's");
    if (!kandidaten.length) { start.disabled = true; intro.appendChild(el("p", { class: "buch" }, "Du hast noch keine Punkte auf Gelb oder Rot gesetzt.")); }
    start.addEventListener("click", () => runde(ziehe(kandidaten, 10)));
    intro.appendChild(start);
    const gesehen = Object.keys(fstat).length;
    if (gesehen) {
      const reset = el("button", { class: "knopf", style: "margin:12px 0 0 8px" }, "Statistik zurücksetzen");
      reset.addEventListener("click", () => { if (confirm("Deine Fragen-Statistik löschen? Ampel und Notizen bleiben.")) { fstat = {}; fspeichern(); baueCheck(); } });
      intro.appendChild(reset);
      intro.appendChild(el("p", { class: "buch" }, `Du hast schon ${gesehen} von ${POOL.length} Fragen gesehen. Das wird nur auf diesem Gerät gespeichert.`));
    }
    v.appendChild(intro);

    function runde(fragen) {
      let i = 0; const falsch = [];
      frage();
      function frage() {
        v.innerHTML = "";
        const q = fragen[i];
        const richtig = q.a[0];
        const antworten = mische(q.a);
        const box = el("div", { class: "frage" });
        const kt = KARTEN.find(x => x.k.id === q.k);
        box.appendChild(el("div", { class: "fortschritt" }, `Frage ${i + 1} von ${fragen.length} · ${kt.k.titel}`));
        box.appendChild(el("h3", null, q.f));
        const an = el("div", { class: "antw" });
        const hilfe = el("div", { class: "steuer", style: "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px" });
        const tb = el("button", { class: "knopf" }, "💡 Hilfe");
        const lb = el("button", { class: "knopf" }, "Lösung zeigen");
        const tbox = el("div", { class: "tipp", hidden: "" }, q.t);
        const rueck = el("div", { class: "rueck" });
        tb.addEventListener("click", () => { tbox.hidden = !tbox.hidden; });
        const fertig = (ok, gezeigt) => {
          an.dataset.fertig = "1";
          [...an.children].forEach(b => { if (b.dataset.ok) b.classList.add("richtig"); });
          const s = fstat[q.id] || { r: 0, f: 0 };
          if (ok) s.r++; else { s.f++; falsch.push(q.k); }
          s.zuletzt = ok ? "r" : "f";
          fstat[q.id] = s; fspeichern();
          hilfe.remove();
          rueck.innerHTML = `<div class="loesung"><p>${gezeigt ? "<b>Lösung:</b> " + richtig + "<br>" : ok ? "<b>Richtig!</b> " : "<b>Nicht ganz.</b> "}${q.e}</p></div>`;
          const w = el("button", { class: "knopf prim", style: "margin-top:10px" }, i + 1 < fragen.length ? "Weiter" : "Auswertung");
          w.addEventListener("click", () => { i++; i < fragen.length ? frage() : ende(); });
          rueck.appendChild(w);
        };
        lb.addEventListener("click", () => { if (!an.dataset.fertig) fertig(false, true); });
        antworten.forEach(a => {
          const b = el("button", null, a);
          if (a === richtig) b.dataset.ok = "1";
          b.addEventListener("click", () => {
            if (an.dataset.fertig) return;
            if (a !== richtig) b.classList.add("falsch");
            fertig(a === richtig, false);
          });
          an.appendChild(b);
        });
        hilfe.append(tb, lb);
        box.append(an, hilfe, tbox, rueck);
        v.appendChild(box);
      }
      function ende() {
        v.innerHTML = "";
        const r = fragen.length - falsch.length;
        const box = el("div", { class: "frage" }, `<h3>${r} von ${fragen.length} richtig</h3>`);
        if (falsch.length) {
          box.appendChild(el("p", null, "Diese Karten könntest du dir nochmal anschauen:"));
          const l = el("div", { class: "liste" });
          [...new Set(falsch)].forEach(id => {
            const x = KARTEN.find(y => y.k.id === id);
            const a = el("a", { class: "zeile", href: "#karte-" + id }, `<span class="dot ${stand[id] || ""}"></span><span>${x.k.titel}</span><small>${x.t.titel}</small>`);
            a.addEventListener("click", e => { e.preventDefault(); oeffneKarte(id); });
            l.appendChild(a);
          });
          box.appendChild(l);
        } else box.appendChild(el("p", null, "Stark! Alles richtig."));
        const n = el("button", { class: "knopf prim", style: "margin-top:12px" }, "Neue Runde");
        n.addEventListener("click", baueCheck);
        box.appendChild(n);
        v.appendChild(box);
      }
    }
  }

  // ---------- Tabs ----------
  const tabs = document.querySelectorAll(".tabs button");
  function zeige(view) {
    tabs.forEach(b => b.setAttribute("aria-selected", b.dataset.view === view ? "true" : "false"));
    document.querySelectorAll(".view").forEach(s => { s.hidden = s.id !== "view-" + view; });
    if (view === "stand") baueStand();
    if (view === "glossar" && !document.getElementById("view-glossar").children.length) baueGlossar();
    if (view === "check" && !document.getElementById("view-check").children.length) baueCheck();
  }
  tabs.forEach(b => b.addEventListener("click", () => { zeige(b.dataset.view); window.scrollTo({ top: document.querySelector(".tabs").offsetTop - 8, behavior: "smooth" }); }));

  baueThemen();
  if (location.hash.startsWith("#karte-")) oeffneKarte(location.hash.slice(7));
  window.addEventListener("hashchange", () => { if (location.hash.startsWith("#karte-")) oeffneKarte(location.hash.slice(7)); });
})();
