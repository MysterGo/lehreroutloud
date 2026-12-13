// Kleine interaktive Animationen für den Klausurbegleiter. Jede Funktion bekommt einen leeren Container.
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const FARBE = { A: "#3b82c4", T: "#e0b021", G: "#2e9d4a", C: "#d6337a", U: "#ea7a1e" };
  const PAAR = { A: "T", T: "A", G: "C", C: "G" };
  const RNA = { A: "U", T: "A", G: "C", C: "G" };

  const h = (tag, attrs, html) => {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  };
  const svg = (w, hgt, inner) => `<svg viewBox="0 0 ${w} ${hgt}" xmlns="${NS}" role="img">${inner}</svg>`;
  const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Figtree,system-ui,sans-serif" font-size="${o.s || 13}" font-weight="${o.w || 700}" fill="${o.f || "#1c2633"}" text-anchor="${o.a || "middle"}">${t}</text>`;

  // Allgemeiner Schritt-Player: frames = [{svg, text}]
  function stepper(box, frames, opts = {}) {
    const bild = h("div"), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const zur = h("button", { class: "knopf", "aria-label": "Zurück" }, "◀");
    const vor = h("button", { class: "knopf prim" }, "Weiter ▶");
    const play = h("button", { class: "knopf" }, "▶ Abspielen");
    const nr = h("span", { class: "stepnr" });
    st.append(zur, vor, play, nr);
    box.append(bild, text, st);
    let i = 0, timer = null;
    const zeig = () => {
      const f = typeof frames === "function" ? frames(i) : frames[i];
      bild.innerHTML = f.svg; text.innerHTML = f.text;
      nr.textContent = `Schritt ${i + 1} von ${opts.n || frames.length}`;
      zur.disabled = i === 0; vor.disabled = i === (opts.n || frames.length) - 1;
    };
    const stop = () => { clearInterval(timer); timer = null; play.textContent = "▶ Abspielen"; };
    zur.onclick = () => { stop(); if (i > 0) { i--; zeig(); } };
    vor.onclick = () => { stop(); if (i < (opts.n || frames.length) - 1) { i++; zeig(); } };
    play.onclick = () => {
      if (timer) return stop();
      if (i === (opts.n || frames.length) - 1) i = 0;
      zeig(); play.textContent = "❚❚ Pause";
      timer = setInterval(() => { if (i < (opts.n || frames.length) - 1) { i++; zeig(); } else stop(); }, opts.takt || 2200);
    };
    zeig();
  }

  const A = {};

  // 1 Doppelhelix: Leiter ↔ Helix
  A.helix = function (box) {
    const seq = "ATGCGTACCGATGCAATCGG".split("");
    const bild = h("div"), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const lab = h("span", { style: "font-weight:700;font-size:14px" }, "Strickleiter");
    const r = h("input", { type: "range", min: "0", max: "100", value: "0", "aria-label": "Verdrillung und Drehung" });
    const lab2 = h("span", { style: "font-weight:700;font-size:14px" }, "Helix drehen");
    const play = h("button", { class: "knopf" }, "▶ Drehen");
    st.append(lab, r, lab2, play);
    box.append(bild, st, text);
    const W = 640, H = 230, mid = 115, amp = 62, x0 = 54, dx = 28, GRENZE = 50;
    let timer = null, rot = 0;
    const yAt = (ph, s) => mid - (s ? -1 : 1) * amp * Math.cos(ph);
    function zeichne() {
      const v = +r.value;
      const t = Math.min(1, v / GRENZE);                     // Verdrillung bis 10 BP pro Windung
      const off = (v > GRENZE ? (v - GRENZE) / (100 - GRENZE) * 2 * Math.PI : 0) + rot; // danach dreht sich die ganze Helix
      const step = t * 2 * Math.PI / 10;                     // max. 36° pro Basenpaar
      const phase = x => (x - x0) / dx * step + off;
      // Rückgrat fein abtasten, nach vorne/hinten getrennt
      let hintenR = "", vorneR = "";
      const xs = []; for (let x = x0 - 14; x <= x0 + (seq.length - 1) * dx + 14; x += 2) xs.push(x);
      [0, 1].forEach(s => {
        const farbe = s ? "#94a3b8" : "#5e6b7b";
        for (let i = 1; i < xs.length; i++) {
          const p0 = phase(xs[i - 1]), p1 = phase(xs[i]);
          const z = (s ? -1 : 1) * Math.sin((p0 + p1) / 2);
          const seg = `<line x1="${xs[i - 1]}" y1="${yAt(p0, s).toFixed(1)}" x2="${xs[i]}" y2="${yAt(p1, s).toFixed(1)}" stroke="${farbe}" stroke-width="7" stroke-linecap="round" opacity="${z < -0.05 ? 0.45 : 1}"/>`;
          z < -0.05 ? (hintenR += seg) : (vorneR += seg);
        }
      });
      let sprossen = "";
      seq.forEach((b, i) => {
        const x = x0 + i * dx, ph = phase(x), y1 = yAt(ph, 0), y2 = yAt(ph, 1), ym = (y1 + y2) / 2, p2 = PAAR[b];
        sprossen += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${ym}" stroke="${FARBE[b]}" stroke-width="8"/><line x1="${x}" y1="${ym}" x2="${x}" y2="${y2}" stroke="${FARBE[p2]}" stroke-width="8"/>`;
        if (t < 0.12) {
          const hb = (b === "G" || b === "C") ? 3 : 2;
          for (let k = 0; k < hb; k++) { const yy = ym - (hb - 1) * 3 + k * 6; sprossen += `<line x1="${x - 6}" y1="${yy}" x2="${x + 6}" y2="${yy}" stroke="#fff" stroke-width="1.5"/>`; }
          sprossen += txt(x, y1 + 20, b, { s: 11, f: "#fff" }) + txt(x, y2 - 12, p2, { s: 11, f: "#fff" });
        }
      });
      const xe = x0 + (seq.length - 1) * dx;
      let s = hintenR + sprossen + vorneR;
      s += txt(x0 - 26, yAt(phase(x0), 0) + 5, "5'", { f: "#5e6b7b" }) + txt(xe + 26, yAt(phase(xe), 0) + 5, "3'", { f: "#5e6b7b" }) +
        txt(x0 - 26, yAt(phase(x0), 1) + 5, "3'", { f: "#94a3b8" }) + txt(xe + 26, yAt(phase(xe), 1) + 5, "5'", { f: "#94a3b8" });
      if (t >= 1) {
        const xa = x0, xb = x0 + 10 * dx;
        s += `<line x1="${xa}" y1="215" x2="${xb}" y2="215" stroke="#2a5cad" stroke-width="2"/><line x1="${xa}" y1="209" x2="${xa}" y2="221" stroke="#2a5cad" stroke-width="2"/><line x1="${xb}" y1="209" x2="${xb}" y2="221" stroke="#2a5cad" stroke-width="2"/>` + txt((xa + xb) / 2, 210, "1 Windung = 10 Basenpaare (3,4 nm)", { s: 12, f: "#2a5cad" });
      }
      bild.innerHTML = svg(W, H, s);
      text.innerHTML = t < 0.12
        ? "<b>Strickleiter:</b> Die Holme sind das Zucker-Phosphat-Rückgrat, die Sprossen die Basenpaare. Weiße Striche = Wasserstoffbrücken (A–T: 2, G–C: 3). Die Stränge laufen antiparallel. Schiebe den Regler nach rechts."
        : t < 1
          ? "<b>Verdrillen:</b> Die Leiter windet sich zur Wendeltreppe, bis eine volle Windung genau 10 Basenpaare lang ist."
          : "<b>Doppelhelix:</b> Rechtsgängige Wendeltreppe mit 10 Basenpaaren pro Windung (3,4 nm). Weiter rechts dreht sich die ganze Helix um ihre Längsachse. Die Basen liegen innen, geschützt vom Rückgrat.";
    }
    const stop = () => { clearInterval(timer); timer = null; play.textContent = "▶ Drehen"; };
    play.onclick = () => {
      if (timer) return stop();
      if (+r.value < GRENZE) r.value = GRENZE;
      play.textContent = "❚❚ Stopp";
      timer = setInterval(() => { if (!box.isConnected) return stop(); rot += 0.08; zeichne(); }, 50);
    };
    r.addEventListener("input", () => { if (+r.value < GRENZE) { rot = 0; stop(); } zeichne(); });
    zeichne();
    const leg = h("div", { class: "buch" }, Object.entries({ A: "Adenin", T: "Thymin", G: "Guanin", C: "Cytosin" }).map(([b, n]) => `<span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${FARBE[b]};margin:0 4px 0 10px"></span>${n}`).join(""));
    box.appendChild(leg);
  };

  // 2 Verpackungsstufen
  A.verpackung = function (box) {
    const stufen = [
      ["Doppelhelix", "2 nm", "Die nackte DNA-Doppelhelix."],
      ["Perlenschnur (Nukleosomen)", "11 nm", "Die DNA wickelt sich knapp zweimal um je ein Histon-Oktamer aus 8 Histon-Proteinen (je zweimal H2A, H2B, H3 und H4). Dazwischen liegt Linker-DNA."],
      ["30-nm-Faser", "30 nm", "Die Perlenschnur wird zu einer dickeren Chromatinfaser aufgewickelt."],
      ["Schleifendomänen", "300 nm", "Die Faser bildet Schleifen, die an einem Proteingerüst hängen."],
      ["Gefaltete Schleifen", "700 nm", "Die Schleifen werden weiter gefaltet und verdichtet."],
      ["Metaphase-Chromosom", "1400 nm", "Höchste Verpackung, nur während der Zellteilung. Zwei Schwesterchromatiden, verbunden am Centromer."]
    ];
    const bild = h("div"), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const r = h("input", { type: "range", min: "0", max: "5", value: "0", step: "1", "aria-label": "Verpackungsstufe" });
    const nr = h("span", { class: "stepnr" });
    st.append(h("span", { style: "font-weight:700;font-size:14px" }, "locker"), r, h("span", { style: "font-weight:700;font-size:14px" }, "dicht"), nr);
    box.append(bild, st, text);
    const W = 640, H = 220;
    const bilder = [
      () => { let a = "", b = ""; for (let x = 20; x <= 620; x += 4) { a += `${x === 20 ? "M" : "L"}${x},${110 + 18 * Math.sin(x / 14)}`; b += `${x === 20 ? "M" : "L"}${x},${110 - 18 * Math.sin(x / 14)}`; } let s = ""; for (let x = 24; x < 620; x += 11) s += `<line x1="${x}" y1="${110 + 18 * Math.sin(x / 14)}" x2="${x}" y2="${110 - 18 * Math.sin(x / 14)}" stroke="#cbd5e1" stroke-width="3"/>`; return s + `<path d="${a}" stroke="#2a5cad" stroke-width="4" fill="none"/><path d="${b}" stroke="#7aa0dd" stroke-width="4" fill="none"/>`; },
      () => {
        // 3 Nukleosomen, jedes aus 8 Histon-Untereinheiten (je 2× H2A, H2B, H3, H4)
        const HF = { H2A: "#ddd6fe", H2B: "#a78bfa", H3: "#7c3aed", H4: "#4c1d95" };
        const xs = [140, 320, 500], y = 100, RX = 54, RY = 26;
        const arc = (x, yy, oben, col, w) => `<path d="M${x - RX},${yy} A${RX},${RY} 0 0,${oben ? 1 : 0} ${x + RX},${yy}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
        let s = "";
        // Linker-DNA
        s += `<path d="M10,${y + 14} C40,${y + 14} 60,${y - 6} ${xs[0] - RX},${y - 6}" fill="none" stroke="#2a5cad" stroke-width="4.5"/>`;
        for (let i = 0; i < 2; i++) s += `<path d="M${xs[i] + RX},${y + 6} C${xs[i] + RX + 40},${y + 6} ${xs[i + 1] - RX - 40},${y - 6} ${xs[i + 1] - RX},${y - 6}" fill="none" stroke="#2a5cad" stroke-width="4.5"/>`;
        s += `<path d="M${xs[2] + RX},${y + 6} C${xs[2] + RX + 30},${y + 6} 600,${y + 14} 630,${y + 14}" fill="none" stroke="#2a5cad" stroke-width="4.5"/>`;
        xs.forEach(x => {
          // hintere Hälften der beiden DNA-Windungen
          s += arc(x, y - 6, true, "#7aa0dd", 4) + arc(x, y + 6, true, "#7aa0dd", 4);
          // hintere Lage: 4 Histone
          [["H2A", -13, -13], ["H2B", 13, -13], ["H4", -13, 13], ["H3", 13, 13]].forEach(([n, dx, dy]) => s += `<circle cx="${x + dx + 12}" cy="${y + dy - 12}" r="13" fill="${HF[n]}" stroke="#2e1065" stroke-width="1.2" opacity=".8"/>`);
          // vordere Lage: 4 Histone
          [["H3", -13, -13], ["H4", 13, -13], ["H2B", -13, 13], ["H2A", 13, 13]].forEach(([n, dx, dy]) => s += `<circle cx="${x + dx - 5}" cy="${y + dy + 5}" r="13" fill="${HF[n]}" stroke="#2e1065" stroke-width="1.2"/>`);
          // vordere Hälften der DNA-Windungen
          s += arc(x, y - 6, false, "#2a5cad", 4.5) + arc(x, y + 6, false, "#2a5cad", 4.5);
        });
        s += `<line x1="320" y1="58" x2="320" y2="40" stroke="#94a3b8" stroke-dasharray="3 3"/>` + txt(320, 32, "Nukleosom: Histon-Oktamer (8 Histone) + knapp 2 DNA-Windungen", { s: 12, f: "#5e6b7b", w: 700 });
        s += `<line x1="410" y1="104" x2="410" y2="160" stroke="#94a3b8" stroke-dasharray="3 3"/>` + txt(410, 174, "Linker-DNA", { s: 12, f: "#5e6b7b", w: 600 });
        let lx = 150; Object.entries(HF).forEach(([n, f]) => { s += `<circle cx="${lx}" cy="205" r="7" fill="${f}" stroke="#2e1065" stroke-width="1"/>` + txt(lx + 12, 209, n + " (2×)", { s: 12, a: "start", f: "#475569", w: 600 }); lx += 92; });
        return s;
      },
      () => { let s = ""; for (let i = 0; i < 26; i++) { const x = 40 + i * 22, y = 110 + (i % 2 ? 22 : -22); s += `<circle cx="${x}" cy="${y}" r="20" fill="#a78bfa" stroke="#2a5cad" stroke-width="3"/>`; } return `<rect x="20" y="70" width="600" height="80" rx="40" fill="#ede9fe"/>` + s; },
      () => { let s = `<rect x="40" y="104" width="560" height="12" rx="6" fill="#94a3b8"/>`; for (let i = 0; i < 9; i++) { const x = 70 + i * 62, up = i % 2; s += `<path d="M${x - 18},110 C${x - 30},${up ? 10 : 210} ${x + 30},${up ? 10 : 210} ${x + 18},110" fill="none" stroke="#7c3aed" stroke-width="10" stroke-linecap="round"/>`; } return s; },
      () => { let s = `<rect x="170" y="30" width="300" height="160" rx="70" fill="#ede9fe"/>`; for (let r2 = 0; r2 < 4; r2++) for (let i = 0; i < 9; i++) { const x = 200 + i * 30, y = 55 + r2 * 37; s += `<path d="M${x},${y} c-10,8 -10,22 0,26 c10,-4 10,-18 0,-26" fill="none" stroke="#7c3aed" stroke-width="6"/>`; } return s; },
      () => `<g fill="#8b5cf6" stroke="#5b21b6" stroke-width="3"><path d="M250,20 Q310,110 250,200 Q275,210 300,200 Q330,110 300,20 Q275,10 250,20Z"/><path d="M390,20 Q330,110 390,200 Q365,210 340,200 Q310,110 340,20 Q365,10 390,20Z"/></g><circle cx="320" cy="110" r="14" fill="#5b21b6"/>` + txt(470, 115, "Centromer", { s: 13, f: "#5e6b7b", a: "start" }) + `<line x1="336" y1="110" x2="464" y2="110" stroke="#94a3b8" stroke-dasharray="4 4"/>`
    ];
    const zeichne = () => {
      const i = +r.value;
      bild.innerHTML = svg(W, H, bilder[i]());
      text.innerHTML = `<b>${stufen[i][0]}</b> (ca. ${stufen[i][1]} Durchmesser): ${stufen[i][2]}`;
      nr.textContent = `Stufe ${i + 1} von 6`;
    };
    r.addEventListener("input", zeichne);
    zeichne();
  };

  // 3 Skizze: Musterskizze zum Aufdecken
  A.skizze = function (box) {
    const b = h("button", { class: "knopf prim" }, "Musterskizze zeigen");
    const bild = h("div", { hidden: "" });
    box.append(b, bild);
    const nuk = (x, y, base, links) => {
      const dir = links ? 1 : -1;
      const px = links ? x - 60 : x + 60;
      return `<circle cx="${px}" cy="${y - 30}" r="13" fill="#fde68a" stroke="#a16207" stroke-width="2"/>${txt(px, y - 26, "P", { s: 12 })}` +
        `<polygon points="${x - 20},${y - 10} ${x},${y - 24} ${x + 20},${y - 10} ${x + 12},${y + 12} ${x - 12},${y + 12}" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>` +
        `<line x1="${px}" y1="${y - 18}" x2="${x - 18 * dir}" y2="${y - 10}" stroke="#475569" stroke-width="2"/>` +
        `<rect x="${links ? x + 22 : x - 92}" y="${y - 14}" width="70" height="26" rx="6" fill="${FARBE[base]}"/>${txt(links ? x + 57 : x - 57, y + 4, base, { f: "#fff" })}`;
    };
    let s = "";
    const L = 150, R = 490;
    [["A", 70], ["G", 170]].forEach(([bas, y]) => {
      s += nuk(L, y, bas, true) + nuk(R, y, PAAR[bas], false);
      const n = bas === "G" ? 3 : 2;
      for (let k = 0; k < n; k++) s += `<line x1="${L + 94}" y1="${y - 6 + k * 6 - (n - 2) * 3}" x2="${R - 94}" y2="${y - 6 + k * 6 - (n - 2) * 3}" stroke="#1c2633" stroke-width="2" stroke-dasharray="6 5"/>`;
    });
    s += `<line x1="${L - 60}" y1="53" x2="${L - 18}" y2="160" stroke="#475569" stroke-width="2"/>`;
    s += `<line x1="${R + 60}" y1="153" x2="${R + 18}" y2="60" stroke="#475569" stroke-width="2"/>`;
    s += txt(L - 100, 30, "5'", { s: 16 }) + txt(L - 100, 215, "3'", { s: 16 }) + txt(R + 100, 30, "3'", { s: 16 }) + txt(R + 100, 215, "5'", { s: 16 });
    s += `<path d="M${L - 118},40 L${L - 118},200" stroke="#2a5cad" stroke-width="3" marker-end="url(#pf)"/><path d="M${R + 118},200 L${R + 118},40" stroke="#2a5cad" stroke-width="3" marker-end="url(#pf)"/>`;
    s += `<rect x="${L - 80}" y="30" width="190" height="70" rx="12" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 5"/>` + txt(L + 15, 245, "Nukleotid (rot umrandet)", { s: 13, f: "#dc2626" });
    s += txt(320, 58, "2 H-Brücken", { s: 12, f: "#5e6b7b", w: 600 }) + txt(320, 155, "3 H-Brücken", { s: 12, f: "#5e6b7b", w: 600 });
    s += txt(320, 268, "Rückgrat außen, Basen innen, antiparallel", { s: 13, f: "#5e6b7b", w: 600 });
    const defs = `<defs><marker id="pf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#2a5cad"/></marker></defs>`;
    bild.innerHTML = svg(640, 280, defs + s) + `<div class="text">Pfeile = Syntheserichtung 5'→3'. P = Phosphat, Fünfeck = Desoxyribose.</div>`;
    b.onclick = () => { bild.hidden = !bild.hidden; b.textContent = bild.hidden ? "Musterskizze zeigen" : "Musterskizze verbergen"; };
  };

  // 4 Meselson-Stahl
  A.meselson = function (box) {
    let modell = "semi", gen = 0;
    const st1 = h("div", { class: "steuer" }), st2 = h("div", { class: "steuer" });
    const seg = h("div", { class: "seg" });
    [["semi", "semikonservativ"], ["kons", "konservativ"], ["disp", "dispersiv"]].forEach(([k, t]) => {
      const b = h("button", { "aria-pressed": k === modell ? "true" : "false" }, t);
      b.onclick = () => { modell = k; seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); zeichne(); };
      seg.appendChild(b);
    });
    st1.append(seg);
    const seg2 = h("div", { class: "seg" });
    [0, 1, 2, 3].forEach(g => {
      const b = h("button", { "aria-pressed": g === gen ? "true" : "false" }, g === 0 ? "Start (¹⁵N)" : g + ". Teilung");
      b.onclick = () => { gen = g; seg2.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); zeichne(); };
      seg2.appendChild(b);
    });
    st2.append(seg2);
    const bild = h("div"), text = h("div", { class: "text" });
    box.append(st1, st2, bild, text);
    function zeichne() {
      // Doppelstränge als Paare von Schwer-Anteilen (1 = 15N, 0 = 14N)
      let ds;
      if (modell === "semi") { ds = [[1, 1]]; for (let i = 0; i < gen; i++) ds = ds.flatMap(([a, b]) => [[a, 0], [b, 0]]); }
      else if (modell === "kons") { ds = [[1, 1]]; for (let i = 0; i < gen; i++) ds = ds.flatMap(d => [d, [0, 0]]); }
      else { ds = [[1, 1]]; for (let i = 0; i < gen; i++) ds = ds.flatMap(([a, b]) => [[a / 2, b / 2], [a / 2, b / 2]]); }
      const banden = {};
      ds.forEach(([a, b]) => { const d = (a + b) / 2; banden[d] = (banden[d] || 0) + 1; });
      // Röhrchen
      let s = `<rect x="70" y="20" width="90" height="200" rx="40" fill="#fff" stroke="#94a3b8" stroke-width="3"/>`;
      s += txt(115, 245, "Zentrifuge", { s: 12, f: "#5e6b7b", w: 600 });
      const yv = d => 70 + d * 120; // leicht oben, schwer unten
      [[0, "leicht"], [0.5, "mittel"], [1, "schwer"]].forEach(([d, n]) => { s += `<line x1="160" y1="${yv(d)}" x2="190" y2="${yv(d)}" stroke="#cbd5e1" stroke-dasharray="3 3"/>` + txt(195, yv(d) + 4, n, { s: 12, f: "#94a3b8", a: "start", w: 600 }); });
      Object.entries(banden).forEach(([d, n]) => { const dick = 4 + 10 * n / ds.length; s += `<rect x="80" y="${yv(+d) - dick / 2}" width="70" height="${dick}" rx="3" fill="#1e3a8a"/>`; });
      // Doppelstränge
      const max = Math.min(ds.length, 8);
      ds.slice(0, max).forEach(([a, b], i) => {
        const x = 280 + (i % 4) * 88, y = 40 + Math.floor(i / 4) * 100;
        const f = v => v === 1 ? "#2a5cad" : v === 0 ? "#f59e0b" : "url(#mix)";
        s += `<rect x="${x}" y="${y}" width="12" height="70" rx="5" fill="${f(a)}"/><rect x="${x + 22}" y="${y}" width="12" height="70" rx="5" fill="${f(b)}"/>`;
      });
      s += `<defs><linearGradient id="mix" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a5cad"/><stop offset=".25" stop-color="#2a5cad"/><stop offset=".25" stop-color="#f59e0b"/><stop offset=".5" stop-color="#f59e0b"/><stop offset=".5" stop-color="#2a5cad"/><stop offset=".6" stop-color="#2a5cad"/><stop offset=".6" stop-color="#f59e0b"/></linearGradient></defs>`;
      s += txt(440, 245, `${ds.length} Doppelstr${ds.length === 1 ? "ang" : "änge"} · blau = ¹⁵N (alt), orange = ¹⁴N (neu)`, { s: 12, f: "#5e6b7b", w: 600 });
      bild.innerHTML = svg(640, 260, s);
      const echt = ["Eine schwere Bande.", "Gemessen: nur eine <b>mittlere</b> Bande.", "Gemessen: eine <b>mittlere</b> und eine <b>leichte</b> Bande.", "Gemessen: mittlere und leichte Bande im Verhältnis 1 : 3."][gen];
      const passt = modell === "semi" || gen === 0 || (modell === "disp" && gen === 1);
      text.innerHTML = `${echt} ${gen === 0 ? "" : passt ? "Dieses Modell passt zum Ergebnis." : "<b>Dieses Modell ist widerlegt.</b>"}`;
    }
    zeichne();
  };

  // Hilfsfunktion Replikationsgabel
  function gabelSVG(k) {
    // k: 0..5 Schritte
    let s = `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#15803d"/></marker></defs>`;
    const fx = 400; // Gabelpunkt
    // unverdoppelte DNA rechts
    s += `<rect x="${fx}" y="104" width="220" height="10" rx="5" fill="#475569"/><rect x="${fx}" y="122" width="220" height="10" rx="5" fill="#94a3b8"/>`;
    if (k === 0) s = s.replace(`x="${fx}"`, `x="40"`).replace(`width="220"`, `width="580"`).replace(`x="${fx}" y="122" width="220"`, `x="40" y="122" width="580"`);
    if (k >= 1) {
      s += `<path d="M${fx},109 L60,40" stroke="#475569" stroke-width="10" stroke-linecap="round"/><path d="M${fx},127 L60,196" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>`;
      s += `<circle cx="${fx + 4}" cy="118" r="22" fill="#fb923c"/>` + txt(fx + 4, 122, "Hel", { s: 11, f: "#fff" });
      s += `<circle cx="${fx + 70}" cy="118" r="16" fill="#facc15"/>` + txt(fx + 70, 122, "Topo", { s: 10 });
      s += txt(40, 30, "3'", { s: 13, f: "#475569" }) + txt(40, 215, "5'", { s: 13, f: "#94a3b8" });
    }
    if (k >= 2) for (let i = 0; i < 4; i++) { const t = 0.2 + i * 0.18; s += `<circle cx="${fx - (fx - 60) * t}" cy="${109 - 69 * t - 10}" r="5" fill="#a855f7"/><circle cx="${fx - (fx - 60) * t}" cy="${127 + 69 * t + 10}" r="5" fill="#a855f7"/>`; }
    const lp = (t, off) => [fx - (fx - 60) * t, 109 - 69 * t + off];
    const fp = (t, off) => [fx - (fx - 60) * t, 127 + 69 * t + off];
    const seg = (p, a, b, col, w = 7) => { const [x1, y1] = p(a, 14), [x2, y2] = p(b, 14); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
    const segF = (a, b, col, w = 7) => { const [x1, y1] = fp(a, -14), [x2, y2] = fp(b, -14); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
    if (k === 3) { s += seg(lp, 0.86, 0.95, "#dc2626"); s += segF(0.12, 0.2, "#dc2626") + segF(0.5, 0.58, "#dc2626"); }
    if (k >= 4) {
      // Leitstrang (oben, wächst zur Gabel hin = nach rechts)
      s += seg(lp, 0.95, 0.08, k >= 5 ? "#15803d" : "#15803d");
      if (k === 4) s += seg(lp, 0.95, 0.88, "#dc2626");
      // Folgestrang (unten): Fragmente wachsen nach links
      [[0.12, 0.45], [0.5, 0.92]].forEach(([a, b]) => { s += segF(a, b, "#15803d"); if (k === 4) s += segF(a, a + 0.07, "#dc2626"); });
      if (k === 4) { const [x, y] = lp(0.08, 14); s += `<circle cx="${x + 10}" cy="${y}" r="13" fill="#0ea5e9"/>` + txt(x + 10, y + 4, "III", { s: 10, f: "#fff" }); const [x2, y2] = fp(0.45, -14); s += `<circle cx="${x2 - 10}" cy="${y2}" r="13" fill="#0ea5e9"/>` + txt(x2 - 10, y2 + 4, "III", { s: 10, f: "#fff" }); }
      if (k >= 5) { const [x, y] = fp(0.47, -14); s += `<circle cx="${x}" cy="${y}" r="11" fill="#16a34a"/>` + txt(x, y + 4, "L", { s: 11, f: "#fff" }); }
      s += txt(230, 30, "Leitstrang →", { s: 13, f: "#15803d" }) + txt(200, 222, "← Folgestrang (Okazaki-Fragmente)", { s: 13, f: "#15803d" });
    }
    return svg(640, 240, s);
  }

  // 5 Grundablauf der Replikation
  A.gabel = function (box) {
    stepper(box, [
      { svg: gabelSVG(0), text: "<b>Ausgangslage:</b> ein DNA-Doppelstrang (dunkel = Strang 1, hell = Strang 2), antiparallel." },
      { svg: gabelSVG(1), text: "<b>Öffnen:</b> Die Topoisomerase entspannt die Helix, die <b>Helicase</b> trennt die Wasserstoffbrücken (ATP). Es entsteht die Replikationsgabel." },
      { svg: gabelSVG(2), text: "<b>Stabilisieren:</b> <span style='color:#a855f7'>SSB-Proteine</span> halten die Einzelstränge auseinander." },
      { svg: gabelSVG(3), text: "<b>Starten:</b> Die Primase setzt kurze <span style='color:#dc2626'>RNA-Primer</span>. Am Leitstrang reicht einer, am Folgestrang braucht jedes Stück einen eigenen." },
      { svg: gabelSVG(4), text: "<b>Verlängern:</b> Die <b>DNA-Polymerase III</b> hängt Nukleotide ans 3'-Ende, immer 5'→3'. Leitstrang: durchgehend. Folgestrang: in Stücken." },
      { svg: gabelSVG(5), text: "<b>Aufräumen:</b> DNA-Polymerase I ersetzt die Primer durch DNA, die <b>Ligase (L)</b> verbindet die Fragmente. Ergebnis: zwei identische Doppelstränge." }
    ]);
  };

  // 6 Enzyme zuordnen
  A.enzyme = function (box) {
    const paare = [
      ["Topoisomerase", "entspannt die verdrillte DNA"],
      ["Helicase", "trennt die Wasserstoffbrücken"],
      ["SSB-Proteine", "stabilisieren die Einzelstränge"],
      ["Primase", "setzt RNA-Primer"],
      ["DNA-Polymerase III", "verknüpft Nukleotide 5'→3'"],
      ["DNA-Polymerase I", "ersetzt Primer durch DNA"],
      ["Ligase", "schließt Lücken im Rückgrat"]
    ];
    const opts = paare.map(p => p[1]).sort();
    box.appendChild(h("div", { class: "text", style: "margin:0 0 10px" }, "<b>Ordne zu:</b> Welche Aufgabe hat welches Enzym?"));
    const g = h("div", { class: "zuord" });
    const sels = paare.map(([e]) => {
      g.appendChild(h("b", null, e));
      const s = h("select", { "aria-label": e }, `<option value="">– wählen –</option>` + opts.map(o => `<option>${o}</option>`).join(""));
      g.appendChild(s);
      return s;
    });
    box.appendChild(g);
    const st = h("div", { class: "steuer" });
    const pr = h("button", { class: "knopf prim" }, "Prüfen");
    const lo = h("button", { class: "knopf" }, "Auflösen");
    const erg = h("span", { class: "stepnr" });
    st.append(pr, lo, erg);
    box.appendChild(st);
    pr.onclick = () => { let r = 0; sels.forEach((s, i) => { const ok = s.value === paare[i][1]; s.className = s.value ? (ok ? "ok" : "falsch") : ""; if (ok) r++; }); erg.textContent = `${r} von ${paare.length} richtig`; };
    lo.onclick = () => { sels.forEach((s, i) => { s.value = paare[i][1]; s.className = "ok"; }); erg.textContent = "Aufgelöst"; };
  };

  // 7 Okazaki-Fragmente: Gabel schrittweise weiter
  A.okazaki = function (box) {
    const N = 5;
    const bild = h("div"), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const zur = h("button", { class: "knopf" }, "◀"), vor = h("button", { class: "knopf prim" }, "Gabel weiter ▶");
    const nr = h("span", { class: "stepnr" });
    st.append(zur, vor, nr);
    box.append(bild, text, st);
    let k = 0;
    function zeichne() {
      const fx = 140 + k * 90; // Gabelposition (wandert nach rechts)
      let s = `<defs><marker id="ok" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#15803d"/></marker></defs>`;
      s += `<rect x="${fx}" y="106" width="${620 - fx}" height="9" rx="4" fill="#475569"/><rect x="${fx}" y="125" width="${620 - fx}" height="9" rx="4" fill="#94a3b8"/>`;
      s += `<rect x="20" y="40" width="${fx - 20}" height="9" rx="4" fill="#475569"/><rect x="20" y="190" width="${fx - 20}" height="9" rx="4" fill="#94a3b8"/>`;
      s += `<path d="M${fx},110 Q${fx - 20},60 ${fx - 40},44" stroke="#475569" stroke-width="9" fill="none"/><path d="M${fx},130 Q${fx - 20},180 ${fx - 40},194" stroke="#94a3b8" stroke-width="9" fill="none"/>`;
      s += txt(14, 48, "3'", { s: 12, a: "end", f: "#475569" }) + txt(14, 198, "5'", { s: 12, a: "end", f: "#94a3b8" });
      // Leitstrang: durchgehend bis kurz vor Gabel
      s += `<line x1="30" y1="62" x2="${fx - 46}" y2="62" stroke="#15803d" stroke-width="8" stroke-linecap="round" marker-end="url(#ok)"/>`;
      s += `<line x1="30" y1="62" x2="50" y2="62" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>`;
      // Folgestrang: Fragmente je Schritt
      for (let i = 0; i <= k; i++) {
        const ende = 140 + i * 90 - 46, start = i === 0 ? 30 : 140 + (i - 1) * 90 - 46 + 6;
        const neu = i === k;
        s += `<line x1="${ende}" y1="176" x2="${start}" y2="176" stroke="${neu ? "#22c55e" : "#15803d"}" stroke-width="8" stroke-linecap="round"/>`;
        s += `<line x1="${ende}" y1="176" x2="${ende - 18}" y2="176" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>`;
        if (neu) s += `<path d="M${ende - 26},160 L${start + 12},160" stroke="#15803d" stroke-width="2" marker-end="url(#ok)"/>`;
      }
      s += txt(200, 30, "Leitstrang: wächst Richtung Gabel →", { s: 13, f: "#15803d", a: "start" });
      s += txt(200, 222, "Folgestrang: jedes Fragment wächst ← weg von der Gabel", { s: 13, f: "#15803d", a: "start" });
      s += `<circle cx="${fx}" cy="120" r="16" fill="#fb923c"/>`;
      bild.innerHTML = svg(640, 236, s);
      text.innerHTML = k === 0
        ? "Die Gabel öffnet sich. Der Leitstrang startet mit einem <span style='color:#dc2626'>Primer</span> und wächst in Richtung Gabel. Am Folgestrang entsteht das erste Stück."
        : `Die Gabel ist weitergewandert. Am Leitstrang geht es einfach weiter. Am Folgestrang braucht es einen <b>neuen Primer</b> und ein neues <b>Okazaki-Fragment</b> (${k + 1} bisher).`;
      nr.textContent = `Schritt ${k + 1} von ${N}`;
      zur.disabled = k === 0; vor.disabled = k === N - 1;
    }
    zur.onclick = () => { if (k > 0) { k--; zeichne(); } };
    vor.onclick = () => { if (k < N - 1) { k++; zeichne(); } };
    zeichne();
  };

  // 8 Codesonne interaktiv
  const CODE = (() => {
    const b = "UCAG", aa = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
    const map = {}; let i = 0;
    for (const x of b) for (const y of b) for (const z of b) map[x + y + z] = aa[i++];
    return map;
  })();
  const AANAME = { F: "Phe – Phenylalanin", L: "Leu – Leucin", S: "Ser – Serin", Y: "Tyr – Tyrosin", C: "Cys – Cystein", W: "Trp – Tryptophan", P: "Pro – Prolin", H: "His – Histidin", Q: "Gln – Glutamin", R: "Arg – Arginin", I: "Ile – Isoleucin", M: "Met – Methionin (Start)", T: "Thr – Threonin", N: "Asn – Asparagin", K: "Lys – Lysin", V: "Val – Valin", A: "Ala – Alanin", D: "Asp – Aspartat", E: "Glu – Glutamat", G: "Gly – Glycin", "*": "Stopp" };
  A.codesonne = function (box) {
    const wahl = ["A", "U", "G"];
    box.appendChild(h("div", { class: "text", style: "margin:0 0 8px" }, "<b>Baue ein Codon der mRNA</b> (5'→3') und sieh, welche Aminosäure es codiert. Wie bei der Codesonne: innen 1. Base, außen 3. Base."));
    const reihen = [];
    ["1. Base", "2. Base", "3. Base"].forEach((l, p) => {
      const r = h("div", { class: "basen", style: "margin-bottom:6px" });
      r.appendChild(h("span", { class: "lab" }, l));
      "UCAG".split("").forEach(b => {
        const k = h("button", { style: `color:${FARBE[b]}`, "aria-pressed": "false" }, b);
        k.onclick = () => { wahl[p] = b; zeichne(); };
        r.appendChild(k);
      });
      reihen.push(r); box.appendChild(r);
    });
    const aus = h("div", { class: "codonaus" });
    const syn = h("div", { class: "text" });
    box.append(aus, syn);
    function zeichne() {
      reihen.forEach((r, p) => r.querySelectorAll("button").forEach(k => { const an = k.textContent === wahl[p]; k.style.background = an ? FARBE[k.textContent] : "#fff"; k.style.color = an ? "#fff" : FARBE[k.textContent]; }));
      const c = wahl.join(""), a = CODE[c];
      aus.innerHTML = `${c} → ${AANAME[a]}`;
      const alle = Object.keys(CODE).filter(x => CODE[x] === a);
      syn.innerHTML = a === "*" ? "Stoppcodons: UAA, UAG, UGA. Hier endet die Translation." :
        alle.length === 1 ? "Nur dieses eine Codon codiert diese Aminosäure." :
        `<b>Redundanz:</b> ${alle.length} Codons codieren diese Aminosäure: ${alle.join(", ")}. ${alle.every(x => x.slice(0, 2) === c.slice(0, 2)) ? "Sie unterscheiden sich nur in der 3. Base." : ""}`;
    }
    zeichne();
  };

  // 9 Transkription
  A.transkription = function (box) {
    const cod = "TACGGTCATCTA"; // codogener Strang, links 3' → rechts 5'
    const W = 760, H = 320;
    const XS = 160, XE = 740, x0 = 236, dx = 34;
    const yT = [118, 76], yB = [148, 190]; // [geschlossen, offen]
    const frame = (k) => {
      // k: 0 Bindung, 1 Öffnen, 2–4 Elongation, 5 Termination
      const pos = [0, 0, 4, 8, 12, 12][k];
      const offen = k >= 1 && k <= 4;
      const px = k === 5 ? XE - 70 : x0 + pos * dx + (k === 0 ? -30 : 0);
      const c = px - 24, half = 92; // Blase um die Polymerase
      const o = x => !offen ? 0 : Math.max(0, Math.min(1, (half - Math.abs(x - c)) / 26));
      const yt = x => yT[0] + (yT[1] - yT[0]) * o(x), yb = x => yB[0] + (yB[1] - yB[0]) * o(x);
      let s = "";
      // Polymerase (hinter der DNA)
      s += `<ellipse cx="${k === 5 ? px + 20 : c}" cy="133" rx="${k === 5 ? 44 : 104}" ry="${k === 5 ? 40 : 82}" fill="#fdba74" opacity="${k === 5 ? 0.45 : 0.55}"/>` + txt(Math.min(k === 5 ? px + 20 : c, W - 70), 40, "RNA-Polymerase", { s: 12, f: "#c2410c" });
      // Promotor und Terminator als Abschnitte
      s += `<rect x="${XS + 6}" y="${yT[0] - 10}" width="58" height="${yB[0] - yT[0] + 20}" rx="6" fill="#dbeafe"/>` + txt(XS + 35, yB[0] + 30, "Promotor", { s: 11, f: "#2a5cad" });
      s += `<rect x="${x0 + 12 * dx + 6}" y="${yT[0] - 10}" width="62" height="${yB[0] - yT[0] + 20}" rx="6" fill="#fde2e2"/>` + txt(x0 + 12 * dx + 37, yB[0] + 30, "Terminator", { s: 11, f: "#dc2626" });
      // Basen
      for (let i = 0; i < 12; i++) {
        const b = cod[i], x = x0 + i * dx + 17, ot = yt(x), ob = yb(x);
        s += `<rect x="${x - 6}" y="${ot}" width="12" height="15" rx="3" fill="${FARBE[PAAR[b]]}"/>`;
        s += `<rect x="${x - 6}" y="${ob - 15}" width="12" height="15" rx="3" fill="${FARBE[b]}"/>`;
      }
      // Stränge
      const pfad = f => { let d = ""; for (let x = XS; x <= XE; x += 4) d += `${x === XS ? "M" : "L"}${x},${f(x).toFixed(1)}`; return d; };
      s += `<path d="${pfad(yt)}" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>`;
      s += `<path d="${pfad(yb)}" fill="none" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>`;
      s += txt(XS - 6, yT[0] + 4, "5'", { s: 12, a: "end", f: "#64748b" }) + txt(XE + 6, yT[0] + 4, "3'", { s: 12, a: "start", f: "#64748b" });
      s += txt(XS - 6, yB[0] + 4, "3'", { s: 12, a: "end", f: "#1e3a8a" }) + txt(XE + 6, yB[0] + 4, "5'", { s: 12, a: "start", f: "#1e3a8a" });
      // Strangbeschriftung links
      s += txt(8, yT[0] - 6, "nicht-codogener", { s: 11, a: "start", f: "#64748b" }) + txt(8, yT[0] + 8, "Strang", { s: 11, a: "start", f: "#64748b" });
      s += txt(8, yB[0] - 2, "codogener Strang", { s: 11, a: "start", f: "#1e3a8a", w: 800 }) + txt(8, yB[0] + 12, "(Matrize)", { s: 11, a: "start", f: "#1e3a8a" });
      // Leserichtung am codogenen Strang
      if (offen || k === 0) {
        const ya = yB[1] + 40;
        s += `<defs><marker id="trpf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#1e3a8a"/></marker></defs>`;
        s += `<line x1="${XS + 70}" y1="${ya}" x2="${XS + 190}" y2="${ya}" stroke="#1e3a8a" stroke-width="2.5" marker-end="url(#trpf)"/>` + txt(XS + 198, ya + 4, "Leserichtung: codogener Strang 3' → 5'", { s: 12, a: "start", f: "#1e3a8a" });
      }
      // mRNA: im Hybrid an der Matrize, dahinter abgelöst
      let m = "";
      for (let i = 0; i < pos; i++) {
        const b = RNA[cod[i]], x = x0 + i * dx + 17;
        if (offen && o(x) > 0.5) m += `<rect x="${x - 6}" y="${yB[1] - 32}" width="12" height="15" rx="3" fill="${FARBE[b]}" stroke="#fff" stroke-width="1"/>` + txt(x, yB[1] - 37, b, { s: 11, f: "#c2410c" });
        else m += `<rect x="${x - 13}" y="${H - 34}" width="26" height="22" rx="5" fill="${FARBE[b]}"/>` + txt(x, H - 18, b, { s: 12, f: "#fff" });
      }
      const frei = [...Array(pos).keys()].filter(i => !(offen && o(x0 + i * dx + 17) > 0.5));
      if (frei.length) m += txt(x0 + 17 - 18, H - 18, "5'", { s: 12, a: "end", f: "#ea7a1e" }) + txt(x0 + frei[frei.length - 1] * dx + 36, H - 18, k === 5 ? "3'" : "", { s: 12, a: "start", f: "#ea7a1e" }) + txt(x0 - 60, H - 18, "mRNA", { s: 12, a: "end", f: "#ea7a1e" });
      s += m;
      return svg(W, H, s);
    };
    stepper(box, [
      { svg: frame(0), text: "<b>Initiation:</b> Die RNA-Polymerase erkennt den <b>Promotor</b> und bindet dort an die noch geschlossene Doppelhelix." },
      { svg: frame(1), text: "<b>Öffnen:</b> Die Polymerase entwindet die DNA und trennt die Wasserstoffbrücken. Es entsteht eine <b>Transkriptionsblase</b>. Nur der untere, <b>codogene Strang</b> (Matrize) wird abgelesen, und zwar in <b>3'→5'-Richtung</b>." },
      { svg: frame(2), text: "<b>Elongation:</b> Komplementäre RNA-Nukleotide lagern sich am codogenen Strang an: gegenüber A wird <b>U</b> eingebaut! Die mRNA wächst in <b>5'→3'-Richtung</b>." },
      { svg: frame(3), text: "<b>Elongation:</b> Die Blase wandert mit der Polymerase. Dahinter schließt sich die Doppelhelix wieder, die mRNA löst sich ab." },
      { svg: frame(4), text: "<b>Elongation:</b> Die Sequenz der mRNA entspricht dem <b>nicht-codogenen</b> Strang, nur mit U statt T." },
      { svg: frame(5), text: "<b>Termination:</b> Am <b>Terminator</b> löst sich die Polymerase, die DNA ist wieder geschlossen. Die fertige mRNA 5'-AUG CCA GUA GAU-3' wird frei." }
    ]);
  };

  // 10 tRNA zum Antippen
  A.trna = function (box) {
    const teile = {
      cca: ["Aminosäurebindestelle", "Am 3'-Ende (Sequenz CCA) wird die passende Aminosäure gebunden."],
      anti: ["Anticodon", "Drei ungepaarte Basen, komplementär zum Codon der mRNA. Hier: Anticodon 3'-UAC-5' passt zum Codon 5'-AUG-3' (Met)."],
      stamm: ["Doppelstrangbereich", "Komplementäre Abschnitte der tRNA paaren miteinander. So entsteht die Kleeblattform (räumlich: L-Form)."],
      schleife: ["Schleifen", "Ungepaarte Bereiche. Sie sind wichtig für die Raumstruktur und dafür, dass Synthetase und Ribosom die tRNA erkennen."]
    };
    const text = h("div", { class: "text" }, "Tippe auf einen Bereich der tRNA.");
    const bel = h("button", { class: "knopf prim" }, "tRNA beladen");
    let beladen = false;
    const bild = h("div");
    function zeichne(aktiv) {
      const hl = k => aktiv === k ? "#f59e0b" : "#3b82c4";
      let s = "";
      s += `<g data-t="stamm" style="cursor:pointer"><rect x="300" y="40" width="40" height="80" rx="10" fill="${hl("stamm")}"/><rect x="300" y="150" width="40" height="60" rx="10" fill="${hl("stamm")}"/></g>`;
      s += `<g data-t="schleife" style="cursor:pointer"><circle cx="230" cy="135" r="34" fill="none" stroke="${hl("schleife")}" stroke-width="14"/><circle cx="410" cy="135" r="34" fill="none" stroke="${hl("schleife")}" stroke-width="14"/><rect x="264" y="128" width="36" height="14" fill="${hl("schleife")}"/><rect x="340" y="128" width="36" height="14" fill="${hl("schleife")}"/></g>`;
      s += `<rect x="300" y="120" width="40" height="30" fill="#3b82c4"/>`;
      s += `<g data-t="anti" style="cursor:pointer"><circle cx="320" cy="238" r="32" fill="none" stroke="${hl("anti")}" stroke-width="14"/>`;
      ["U", "A", "C"].forEach((b, i) => { s += `<rect x="${296 + i * 18}" y="262" width="14" height="22" rx="3" fill="${FARBE[b]}"/>` + txt(303 + i * 18, 300, b, { s: 12 }); });
      s += `</g>`;
      s += `<g data-t="cca" style="cursor:pointer"><rect x="330" y="4" width="14" height="40" rx="5" fill="${hl("cca")}"/>` + txt(370, 22, "3' CCA", { s: 12, a: "start" }) + `</g>`;
      s += txt(285, 30, "5'", { s: 12 });
      if (beladen) s += `<circle cx="337" cy="-6" r="0"/><polygon points="337,-30 322,-4 352,-4" fill="#22c55e" transform="translate(0,30)"/>` + txt(395, 50, "Met", { s: 14, f: "#15803d", a: "start" });
      s += txt(520, 135, "Synthetase belädt", { s: 12, f: "#5e6b7b", a: "middle", w: 600 }).replace("Synthetase belädt", beladen ? "beladene tRNA" : "unbeladene tRNA");
      bild.innerHTML = svg(640, 310, s);
      bild.querySelectorAll("[data-t]").forEach(g => g.addEventListener("click", () => { const t = g.getAttribute("data-t"); text.innerHTML = `<b>${teile[t][0]}:</b> ${teile[t][1]}`; zeichne(t); }));
    }
    bel.onclick = () => {
      beladen = !beladen; zeichne();
      bel.textContent = beladen ? "Zurücksetzen" : "tRNA beladen";
      text.innerHTML = beladen ? "<b>Beladen:</b> Die Aminoacyl-tRNA-Synthetase erkennt Anticodon und Aminosäure (Schlüssel-Schloss) und verknüpft Methionin mit dem 3'-Ende. Dabei wird ATP zu AMP + 2 P gespalten." : "Tippe auf einen Bereich der tRNA.";
    };
    const st = h("div", { class: "steuer" }); st.append(bel);
    box.append(bild, text, st);
    zeichne();
  };

  // 11 Translation am Ribosom
  A.translation = function (box) {
    const codons = ["AUG", "GCU", "UGG", "AAA", "UAG"];
    const aa = ["Met", "Ala", "Trp", "Lys"];
    const anti = { AUG: "UAC", GCU: "CGA", UGG: "ACC", AAA: "UUU" };
    const cw = 84, x0 = 150, my = 200;
    // Zustand: p = Index Codon in P-Stelle, aBes = A-Stelle besetzt, kette an welcher Stelle, e = tRNA in E
    const zust = [
      { p: 0, a: false, e: false, kette: "P", t: "<b>Initiation:</b> Die kleine Untereinheit hat das Startcodon AUG gefunden. Die Start-tRNA mit <b>Met</b> sitzt in der P-Stelle, die große Untereinheit ist angelagert." },
      { p: 0, a: true, e: false, kette: "P", t: "<b>Elongation 1:</b> Eine beladene tRNA mit passendem Anticodon (CGA) besetzt die <b>A-Stelle</b> und bringt <b>Ala</b>." },
      { p: 0, a: true, e: false, kette: "A", t: "<b>Elongation 2:</b> Die rRNA knüpft eine <b>Peptidbindung</b>. Die Kette (Met) hängt jetzt an der tRNA in der A-Stelle." },
      { p: 1, a: false, e: true, kette: "P", t: "<b>Elongation 3:</b> Das Ribosom rückt ein Codon weiter (GTP). Die leere tRNA ist in der <b>E-Stelle</b> und verlässt das Ribosom. Die A-Stelle ist frei." },
      { p: 1, a: true, e: false, kette: "A", t: "<b>Wiederholung:</b> Die nächste tRNA bringt <b>Trp</b>, wieder Peptidbindung. Das passiert Codon für Codon." },
      { p: 3, a: false, e: false, kette: "P", stopp: true, t: "<b>Termination:</b> Das Stoppcodon <b>UAG</b> erreicht die A-Stelle. Keine tRNA passt, ein <b>Release-Faktor</b> bindet." },
      { p: 3, a: false, e: false, kette: "frei", ende: true, t: "<b>Ende:</b> Das Polypeptid Met-Ala-Trp-Lys wird frei, das Ribosom zerfällt in seine Untereinheiten. Danach: Faltung und posttranslationale Modifikation." }
    ];
    const frame = i => {
      const z = zust[i];
      let s = "";
      // Ribosom: P-Stelle über Codon z.p, E links, A rechts
      const pX = x0 + z.p * cw;
      const rx = pX - cw; // E-Stelle Start
      if (!z.ende) {
        s += `<rect x="${rx - 10}" y="40" width="${cw * 3 + 20}" height="140" rx="60" fill="#fdba74" opacity=".55"/>`;
        s += `<rect x="${rx}" y="${my + 34}" width="${cw * 3}" height="34" rx="16" fill="#fdba74" opacity=".75"/>`;
        ["E", "P", "A"].forEach((l, j) => { s += txt(rx + j * cw + cw / 2, 62, l, { s: 16, f: "#9a3412" }); });
      } else {
        s += `<rect x="440" y="20" width="150" height="70" rx="35" fill="#fdba74" opacity=".45"/><rect x="460" y="250" width="120" height="28" rx="14" fill="#fdba74" opacity=".6"/>`;
      }
      // mRNA
      s += `<line x1="20" y1="${my + 26}" x2="620" y2="${my + 26}" stroke="#64748b" stroke-width="3"/>` + txt(14, my + 30, "5'", { s: 12, a: "end" }) + txt(626, my + 30, "3'", { s: 12, a: "start" });
      codons.forEach((c, j) => {
        c.split("").forEach((b, q) => { s += `<rect x="${x0 + j * cw + q * 26 + 2}" y="${my}" width="22" height="24" rx="3" fill="${FARBE[b]}"/>` + txt(x0 + j * cw + q * 26 + 13, my + 17, b, { s: 12, f: "#fff" }); });
      });
      const tRNA = (cx, aaName, ant, mitKette) => {
        let t = `<rect x="${cx - 26}" y="${my - 78}" width="52" height="62" rx="12" fill="#22d3ee" opacity=".9"/>`;
        ant.split("").forEach((b, q) => { t += txt(cx - 18 + q * 18, my - 22, b, { s: 12, f: "#0f172a" }); });
        if (aaName) t += `<circle cx="${cx}" cy="${my - 94}" r="16" fill="#a78bfa"/>` + txt(cx, my - 90, aaName, { s: 11, f: "#fff" });
        return t;
      };
      const kette = (cx, n) => { let t = ""; for (let q = 0; q < n; q++) t += `<circle cx="${cx - q * 30}" cy="${my - 94 - (q ? 22 : 0)}" r="16" fill="#a78bfa"/>` + txt(cx - q * 30, my - 90 - (q ? 22 : 0), aa[n - 1 - q], { s: 11, f: "#fff" }); return t; };
      const nKette = i <= 2 ? 1 : i === 3 ? 2 : i === 4 ? 2 : 4;
      if (!z.ende) {
        // P-Stelle
        const pC = pX + cw / 2;
        if (!z.stopp) s += tRNA(pC, null, anti[codons[z.p]]);
        else s += tRNA(pC, null, "UUU");
        // A-Stelle
        if (z.a) s += tRNA(pC + cw, null, anti[codons[z.p + 1]]);
        if (z.e) s += `<g opacity=".5">${tRNA(pC - cw, null, anti[codons[z.p - 1]])}</g>`;
        // Kette
        if (i === 1) s += kette(pC, 1) + `<circle cx="${pC + cw}" cy="${my - 94}" r="16" fill="#a78bfa"/>` + txt(pC + cw, my - 90, "Ala", { s: 11, f: "#fff" });
        else if (i === 4) { s += kette(pC + cw, 3); }
        else if (z.kette === "A") s += kette(pC + cw, 2);
        else s += kette(pC, i === 0 ? 1 : i === 5 ? 4 : 2);
        if (z.stopp) s += `<rect x="${pC + cw - 22}" y="${my - 70}" width="44" height="54" rx="8" fill="#dc2626"/>` + txt(pC + cw, my - 38, "RF", { s: 13, f: "#fff" });
      } else {
        for (let q = 0; q < 4; q++) s += `<circle cx="${160 + q * 34}" cy="${60 + (q % 2) * 18}" r="16" fill="#a78bfa"/>` + txt(160 + q * 34, 64 + (q % 2) * 18, aa[q], { s: 11, f: "#fff" });
        s += txt(210, 120, "fertiges Polypeptid", { s: 13, f: "#5e6b7b", w: 600 });
      }
      return svg(640, 290, s);
    };
    stepper(box, zust.map((z, i) => ({ svg: frame(i), text: z.t })));
  };

  // 12 Prokaryoten: gekoppelte Transkription und Translation
  A.prokaryot = function (box) {
    const frame = k => {
      let s = `<rect x="10" y="10" width="620" height="230" rx="40" fill="#f0fdf4" stroke="#86efac" stroke-width="3"/>` + txt(560, 36, "Bakterium", { s: 13, f: "#15803d" });
      s += `<rect x="40" y="70" width="560" height="10" rx="5" fill="#475569"/>` + txt(596, 62, "DNA (frei im Cytoplasma)", { s: 12, f: "#475569", a: "end" });
      const px = 150 + k * 140;
      s += `<ellipse cx="${px}" cy="78" rx="30" ry="24" fill="#fdba74"/>`;
      // mRNA hängt von der Polymerase nach links unten
      s += `<path d="M${px - 10},96 Q${px - 60},${150} ${Math.max(60, px - 200)},${190}" stroke="#ea7a1e" stroke-width="5" fill="none"/>`;
      for (let r = 0; r <= k; r++) {
        const t = 0.25 + r * 0.3; if (t > 0.95) continue;
        const x = (1 - t) * (1 - t) * (px - 10) + 2 * (1 - t) * t * (px - 60) + t * t * Math.max(60, px - 200);
        const y = (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 150 + t * t * 190;
        s += `<ellipse cx="${x}" cy="${y}" rx="18" ry="14" fill="#f59e0b"/><circle cx="${x + 6}" cy="${y - 22}" r="6" fill="#a78bfa"/><circle cx="${x + 14}" cy="${y - 32}" r="6" fill="#a78bfa"/>`;
      }
      return svg(640, 250, s);
    };
    stepper(box, [
      { svg: frame(0), text: "Die RNA-Polymerase beginnt mit der Transkription. Kein Zellkern trennt DNA und Ribosomen." },
      { svg: frame(1), text: "Noch während die mRNA wächst, setzt sich das erste <b>Ribosom</b> an ihr 5'-Ende und beginnt mit der Translation." },
      { svg: frame(2), text: "Weitere Ribosomen folgen (<b>Polysom</b>). Transkription und Translation laufen <b>gleichzeitig</b> ab. So entstehen in kurzer Zeit viele Proteine." }
    ]);
  };

  // 13 Capping und Poly-A
  A.capping = function (box) {
    const frame = k => {
      let s = `<path d="M20,30 L330,30 Q370,30 370,70 L370,200 Q370,240 330,240 L20,240" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="3"/>` + txt(64, 54, "Zellkern", { s: 13, f: "#be185d" });
      s += `<rect x="362" y="122" width="16" height="36" fill="#fff"/>` + txt(392, 112, "Kernpore", { s: 11, f: "#5e6b7b", a: "start", w: 600 }) + txt(520, 54, "Cytoplasma", { s: 13, f: "#5e6b7b" });
      if (k === 3) {
        s = `<rect x="20" y="30" width="600" height="210" rx="20" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>` + txt(320, 60, "Was wäre ohne Kappe und Poly-A-Schwanz?", { s: 14, f: "#dc2626" });
        s += `<rect x="170" y="130" width="200" height="16" rx="5" fill="#16a34a"/><rect x="140" y="130" width="30" height="16" rx="5" fill="#16a34a" opacity=".25"/><rect x="370" y="130" width="40" height="16" rx="5" fill="#16a34a" opacity=".25"/>`;
        s += `<path d="M110,138 m-26,0 a26,26 0 1,0 52,0 l-26,0z" fill="#7c3aed"/><path d="M450,138 m-26,0 a26,26 0 1,1 52,0 l-26,0z" fill="#7c3aed"/>` + txt(290, 205, "Exonukleasen bauen die RNA von beiden Enden her ab", { s: 12, f: "#7c3aed" });
        return svg(640, 260, s);
      }
      const x = 60, y = 140;
      // prä-mRNA: Exons (grün) und Introns (grau)
      [[0, 40, 1], [40, 20, 0], [60, 40, 1], [100, 20, 0], [120, 40, 1]].forEach(([a, l, e]) => s += `<rect x="${x + 20 + a}" y="${y + (e ? 0 : 4)}" width="${l}" height="${e ? 16 : 8}" rx="4" fill="${e ? "#16a34a" : "#cbd5e1"}"/>`);
      s += txt(x + 100, y + 40, "prä-mRNA (mit Introns)", { s: 12, f: "#475569" });
      s += txt(x + 4, y + 12, k >= 1 ? "" : "5'", { s: 11, a: "end" }) + txt(x + 26 + 160 + (k >= 2 ? 60 : 0), y + 12, "3'", { s: 11, a: "start" });
      if (k >= 1) s += `<circle cx="${x + 8}" cy="${y + 8}" r="12" fill="#9ca3af"/>` + txt(x + 8, y + 12, "G", { s: 11, f: "#fff" }) + (k === 1 ? txt(x + 8, y - 18, "5'-Kappe", { s: 12, f: "#2a5cad" }) : "");
      if (k >= 2) s += `<rect x="${x + 180}" y="${y}" width="60" height="16" rx="5" fill="#f59e0b"/>` + txt(x + 210, y + 12, "AAAA…", { s: 10, f: "#fff" }) + (k === 2 ? txt(x + 210, y - 18, "Poly-A-Schwanz", { s: 12, f: "#c2410c" }) : "");
      if (k === 4) {
        s += `<line x1="330" y1="140" x2="410" y2="140" stroke="#dc2626" stroke-width="3"/><line x1="356" y1="126" x2="384" y2="154" stroke="#dc2626" stroke-width="4"/><line x1="384" y1="126" x2="356" y2="154" stroke="#dc2626" stroke-width="4"/>`;
        s += `<rect x="410" y="168" width="214" height="56" rx="12" fill="#ecfccb" stroke="#84cc16" stroke-width="2"/>` + txt(517, 191, "Noch nicht fertig!", { s: 13, f: "#365314" }) + txt(517, 211, "Weiter beim Punkt „Spleißen“ ➜", { s: 12, f: "#365314", w: 600 });
      }
      return svg(640, 260, s);
    };
    stepper(box, [
      { svg: frame(0), text: "Im Zellkern entsteht durch Transkription zuerst eine <b>prä-mRNA</b>. Sie enthält noch Exons (grün) und Introns (grau)." },
      { svg: frame(1), text: "<b>Capping:</b> Schon während der Transkription bekommt das 5'-Ende eine <b>Kappe</b> aus einem veränderten (methylierten) Guanin-Nukleotid." },
      { svg: frame(2), text: "<b>Polyadenylierung:</b> Hinter dem Signal AAUAAA wird geschnitten und ein <b>Poly-A-Schwanz</b> (50–200 A) angehängt." },
      { svg: frame(3), text: "<b>Wozu?</b> Ohne Kappe und Schwanz würden <b>Exonukleasen</b> die mRNA von den Enden her schnell abbauen. Außerdem erkennt später das Ribosom die mRNA an der Kappe." },
      { svg: frame(4), text: "Die mRNA bleibt aber <b>noch im Zellkern</b>, denn sie enthält noch Introns. Als Nächstes wird gespleißt. <a href='#karte-spleissen'>Weiter beim Punkt Spleißen ➜</a>" }
    ]);
  };

  // 14 Spleißen und alternatives Spleißen
  A.spleissen = function (box, alt) {
    const ex = [["1", "#1d4ed8"], ["2", "#16a34a"], ["3", "#ea7a1e"], ["4", "#9333ea"]];
    let an = [true, true, true, true], gespl = false;
    const bild = h("div"), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const sp = h("button", { class: "knopf prim" }, "Spleißen");
    const seg = h("div", { class: "seg" });
    ["Exon 2", "Exon 3"].forEach((l, j) => {
      const b = h("button", { "aria-pressed": "true" }, l);
      b.onclick = () => { an[j + 1] = !an[j + 1]; b.setAttribute("aria-pressed", an[j + 1] ? "true" : "false"); gespl = true; zeichne(); };
      seg.appendChild(b);
    });
    if (alt) st.append(sp, h("span", { style: "font-weight:700;font-size:14px;margin-left:6px" }, "Exons wählen:"), seg); else st.append(sp);
    box.append(bild, text, st);
    sp.onclick = () => { gespl = !gespl; sp.textContent = gespl ? "Zurück zur prä-mRNA" : "Spleißen"; zeichne(); };
    function zeichne() {
      let s = txt(20, 30, "prä-mRNA", { s: 13, a: "start", f: "#475569" });
      let x = 40;
      ex.forEach(([n, f], i) => {
        s += `<rect x="${x}" y="44" width="80" height="26" rx="5" fill="${f}" opacity="${gespl && !an[i] ? 0.25 : 1}"/>` + txt(x + 40, 62, "Exon " + n, { s: 12, f: "#fff" });
        x += 80;
        if (i < 3) { s += `<rect x="${x}" y="51" width="60" height="12" rx="4" fill="#cbd5e1" opacity="${gespl ? 0.3 : 1}"/>` + (gespl ? "" : txt(x + 30, 88, "Intron", { s: 11, f: "#94a3b8" })); x += 60; }
      });
      s += `<circle cx="28" cy="57" r="9" fill="#9ca3af"/>` + `<rect x="${x}" y="51" width="40" height="12" rx="4" fill="#f59e0b"/>`;
      if (gespl) {
        s += txt(20, 128, "reife mRNA", { s: 13, a: "start", f: "#475569" });
        let x2 = 40;
        s += `<circle cx="28" cy="155" r="9" fill="#9ca3af"/>`;
        ex.forEach(([n, f], i) => { if (!an[i]) return; s += `<rect x="${x2}" y="142" width="80" height="26" rx="5" fill="${f}"/>` + txt(x2 + 40, 160, "Exon " + n, { s: 12, f: "#fff" }); x2 += 80; });
        s += `<rect x="${x2}" y="149" width="40" height="12" rx="4" fill="#f59e0b"/>`;
        if (!alt) s += `<path d="M${x2 + 60},155 L${x2 + 140},155" stroke="#94a3b8" stroke-width="3" marker-end="url(#sppf)"/><defs><marker id="sppf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="#94a3b8"/></marker></defs>` + txt(x2 + 100, 185, "durch die Kernpore", { s: 11, f: "#5e6b7b" }) + txt(x2 + 100, 200, "ins Cytoplasma", { s: 11, f: "#5e6b7b" });
        // Protein-Symbol
        if (alt) {
        let px = 60;
        ex.forEach(([n, f], i) => { if (!an[i]) return; s += `<path d="M${px},215 q15,-22 30,0 t30,0" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>`; px += 60; });
        const v = an.map((a, i) => a ? i + 1 : null).filter(Boolean).join("-");
        s += txt(px + 20, 220, "Protein " + ({ "1-2-3-4": "A", "1-3-4": "B", "1-2-4": "C", "1-4": "D" }[v] || ""), { s: 14, a: "start" });
        }
      }
      bild.innerHTML = svg(640, 250, s);
      const v = an.map((a, i) => a ? i + 1 : null).filter(Boolean).join("-");
      text.innerHTML = !alt
        ? (!gespl
          ? "Nach Capping und Polyadenylierung enthält die prä-mRNA noch alle <b>Introns</b> (grau). Tippe auf <b>Spleißen</b>."
          : "Das <b>Spleißosom</b> hat die Introns herausgeschnitten und die <b>Exons</b> verknüpft. Jetzt ist die mRNA reif und verlässt den Zellkern durch eine Kernpore.")
        : !gespl
          ? "Die prä-mRNA enthält Exon 1 bis 4. Schalte unten Exon 2 oder Exon 3 aus und schau, welche reife mRNA entsteht."
          : v === "1-2-3-4"
            ? "Alle Exons sind drin: Es entsteht Protein A. Schalte jetzt Exon 2 oder 3 aus."
            : `<b>Alternatives Spleißen:</b> Exons ${v} bleiben drin. Das fehlende Exon wurde mit herausgeschnitten, also entsteht aus demselben Gen ein anderes Protein.`;
    }
    zeichne();
  };

  // Genregulation: Enhancer, Silencer, Mediator, Schleifenbildung
  A.regulation = function (box) {
    const bild = h("div"), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const seg = h("div", { class: "seg" });
    const ZUST = [["grund", "Kein TF gebunden"], ["enh", "TF an Enhancer"], ["sil", "TF an Silencer"]];
    let zustand = "grund", t = 0, kontakt = "enh", raf = null;
    ZUST.forEach(([z, l]) => {
      const b = h("button", { "aria-pressed": z === zustand ? "true" : "false" }, l);
      b.onclick = () => { zustand = z; [...seg.children].forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); starte(); };
      seg.appendChild(b);
    });
    st.append(seg);
    box.append(bild, st, text);
    // Lage der Elemente entlang der DNA (s von 0 bis 1)
    const S = { enh: [0.10, 0.18], sil: [0.30, 0.38], prom: [0.58, 0.64], gen: [0.65, 0.97] };
    const bez = (p0, p1, p2, p3, u) => { const v = 1 - u; return [v*v*v*p0[0] + 3*v*v*u*p1[0] + 3*v*u*u*p2[0] + u*u*u*p3[0], v*v*v*p0[1] + 3*v*v*u*p1[1] + 3*v*u*u*p2[1] + u*u*u*p3[1]]; };
    const gerade = s => [20 + s * 600, 250];
    function schleife(s, k) {
      // k: welches Element (enh/sil) den Mediator berührt
      const sK = (S[k][0] + S[k][1]) / 2, sP = S.prom[0], C = [318, 128];
      if (s <= sK) { const u = s / sK; return [20 + u * (C[0] - 20), 128 + 0 * u]; }
      if (s >= sP) return [372 + (s - sP) / (1 - sP) * 248, 250];
      const u = (s - sK) / (sP - sK);
      return u < 0.5 ? bez(C, [300, 20], [120, 30], [110, 150], u * 2) : bez([110, 150], [100, 240], [250, 250], [372, 250], (u - 0.5) * 2);
    }
    const pt = s => { const a = gerade(s), b = schleife(s, kontakt); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    const linie = (s0, s1, farbe, w) => { let d = ""; for (let i = 0; i <= 40; i++) { const p = pt(s0 + (s1 - s0) * i / 40); d += (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); } return `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
    const mitte = k => pt((S[k][0] + S[k][1]) / 2);
    function zeichne() {
      let s = linie(0, 1, "#94a3b8", 7);
      s += linie(S.enh[0], S.enh[1], "#16a34a", 11) + linie(S.sil[0], S.sil[1], "#dc2626", 11) + linie(S.prom[0], S.prom[1], "#2a5cad", 11) + linie(S.gen[0], S.gen[1], "#f59e0b", 11);
      const e = mitte("enh"), si = mitte("sil"), g = mitte("gen");
      const lab = (p, k, l, f) => (t > 0.5 && S[k][0] > S[kontakt][0]) ? txt(p[0] + 16, p[1] + 4, l, { s: 12, f, a: "start" }) : txt(p[0], p[1] + 26, l, { s: 12, f });
      s += lab(e, "enh", "Enhancer", "#15803d") + lab(si, "sil", "Silencer", "#b91c1c");
      s += txt(400, 278, "Promotor", { s: 12, f: "#2a5cad" }) + txt(g[0], 278, "Gen", { s: 12, f: "#b45309" });
      if (t < 0.5) s += txt((mitte("sil")[0] + 372) / 2, 240, "… viele tausend Basenpaare …", { s: 11, f: "#94a3b8", w: 600 });
      // RNA-Polymerase und Mediator
      const block = zustand === "sil" && t > 0.95;
      s += `<ellipse cx="430" cy="236" rx="42" ry="24" fill="#fde68a" stroke="#b45309" stroke-width="2" opacity="${block ? 0.45 : 1}"/>` + txt(430, 240, "RNA-Pol.", { s: 12, f: "#92400e" });
      s += `<path d="M352,150 q20,-34 62,-22 q34,12 18,44 q-12,28 -50,22 q-36,-6 -30,-44z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>` + txt(385, 160, "Mediator", { s: 12, f: "#4c1d95" });
      s += `<path d="M370,180 L378,226" stroke="#6d28d9" stroke-width="2" stroke-dasharray="3 3"/>`;
      // gebundene Transkriptionsfaktoren (Proteine)
      if (zustand === "enh") { const q = mitte("enh"); s += `<path d="M${q[0] - 14},${q[1] - 6} q-4,-26 14,-28 q20,0 16,28z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>` + (t < 0.9 ? txt(q[0] + 2, q[1] - 40, "TF (Protein)", { s: 11, f: "#15803d" }) : "") + txt(q[0] + 2, q[1] - 14, "TF", { s: 10, f: "#fff" }); }
      if (zustand === "sil") { const q = mitte("sil"); s += `<path d="M${q[0] - 14},${q[1] - 6} q-4,-26 14,-28 q20,0 16,28z" fill="#f87171" stroke="#b91c1c" stroke-width="2"/>` + (t < 0.9 ? txt(q[0] + 2, q[1] - 40, "TF (Protein)", { s: 11, f: "#b91c1c" }) : "") + txt(q[0] + 2, q[1] - 14, "TF", { s: 10, f: "#fff" }); }
      if (t > 0.95 && zustand !== "grund") s += `<circle cx="336" cy="128" r="9" fill="none" stroke="${zustand === "enh" ? "#16a34a" : "#dc2626"}" stroke-width="3"/>` + txt(440, 136, "Kontakt TF – Mediator", { s: 12, f: "#4c1d95", a: "start" });
      if (block) s += `<line x1="410" y1="226" x2="450" y2="256" stroke="#dc2626" stroke-width="4"/><line x1="450" y1="226" x2="410" y2="256" stroke="#dc2626" stroke-width="4"/>`;
      // Transkriptionsrate
      const rate = t < 0.95 ? 0.25 : zustand === "enh" ? 0.95 : zustand === "sil" ? 0.04 : 0.25;
      s += txt(500, 30, "Transkriptionsrate", { s: 12, f: "#475569", a: "start" }) + `<rect x="500" y="40" width="120" height="14" rx="7" fill="#e2e8f0"/><rect x="500" y="40" width="${120 * rate}" height="14" rx="7" fill="${rate > 0.5 ? "#16a34a" : rate < 0.1 ? "#dc2626" : "#eab308"}"/>`;
      const n = rate > 0.5 ? 5 : rate < 0.1 ? 0 : 1;
      for (let i = 0; i < n; i++) s += `<path d="M${505 + i * 24},${80} q5,-8 10,0 t10,0" fill="none" stroke="#ea7a1e" stroke-width="3" stroke-linecap="round"/>`;
      s += txt(500, 104, n ? `${n === 5 ? "viel" : "wenig"} mRNA` : "keine mRNA", { s: 11, f: "#ea7a1e", a: "start" });
      bild.innerHTML = svg(640, 290, s);
      text.innerHTML = zustand === "grund"
        ? "<b>Grundzustand:</b> Am Promotor sitzen RNA-Polymerase und Mediator. Ohne Transkriptionsfaktoren an Enhancer oder Silencer wird das Gen nur selten abgelesen. Tippe auf einen der Knöpfe."
        : zustand === "enh"
          ? "<b>TF an Enhancer:</b> Ein Transkriptionsfaktor (Protein) bindet am Enhancer. Die DNA bildet eine <b>Schleife</b>, der TF berührt den <b>Mediator</b>. Der Mediator erleichtert der RNA-Polymerase den Zugang zum Promotor: Das Gen wird <b>häufig</b> abgelesen."
          : "<b>TF an Silencer:</b> Ein Transkriptionsfaktor (Protein) bindet am Silencer. Über die <b>Schleife</b> kommt er an den <b>Mediator</b>. Jetzt wird die RNA-Polymerase gebremst und kann kaum binden: Das Gen wird <b>selten oder gar nicht</b> abgelesen.";
    }
    function starte() {
      cancelAnimationFrame(raf);
      const ziel = zustand === "grund" ? 0 : 1;
      const schritt = () => {
        // erst Schleife lösen, wenn das andere Element andocken soll
        if (ziel === 1 && kontakt !== zustand) { t = Math.max(0, t - 0.05); if (t === 0) kontakt = zustand; }
        else t += Math.sign(ziel - t) * Math.min(0.05, Math.abs(ziel - t));
        zeichne();
        if (t !== ziel || (ziel === 1 && kontakt !== zustand)) raf = requestAnimationFrame(schritt);
      };
      schritt();
    }
    zeichne();
  };

  // Interaktive Übung nach Buchbild: gefaltete DNA um den Mediator, TF an Enhancer/Silencer, Zugang der Polymerase symbolisch
  A.tfzuordnung = function (box) {
    const W = 640, H = 440;
    const bild = h("div", { style: "touch-action:none" }), text = h("div", { class: "text" });
    const st = h("div", { class: "steuer" });
    const reset = h("button", { class: "knopf" }, "↺ Neu starten");
    st.append(reset);
    box.append(bild, text, st);
    // Bindestellen auf der gefalteten DNA: Lage, Ausrichtung, TF-Position gebunden (b) und am Mediator (v)
    const SITES = [
      { id: "e1", typ: "enh", seg: "M215,128 L265,128", lab: [240, 116, "middle"], b: [240, 147], v: [240, 154] },
      { id: "s1", typ: "sil", seg: "M355,128 L405,128", lab: [380, 116, "middle"], b: [380, 147], v: [380, 152] },
      { id: "e2", typ: "enh", seg: "M545,215 L545,170", lab: [556, 196, "start"], b: [508, 193], v: [500, 196] },
      { id: "s2", typ: "sil", seg: "M140,268 L188,288", lab: [132, 296, "end"], b: [196, 262], v: [204, 254] },
      { id: "e3", typ: "enh", seg: "M545,160 L547,128", lab: [558, 146, "start"], b: [514, 140], v: [490, 150] },
      { id: "s3", typ: "sil", seg: "M64,221 L92,243", lab: [58, 250, "end"], b: [112, 214], v: [152, 206] }
    ];
    const TOK0 = [{ id: "a1", typ: "akt", x: 110 }, { id: "a2", typ: "akt", x: 176 }, { id: "a3", typ: "akt", x: 242 }, { id: "r1", typ: "rep", x: 308 }, { id: "r2", typ: "rep", x: 374 }, { id: "r3", typ: "rep", x: 440 }];
    const TY = 416;
    let tok, gewaehlt = null, meldung = "", drag = null;
    const DNA = "M450,8 C450,80 430,128 405,128 L355,128 C318,128 335,36 300,36 C265,36 282,128 265,128 L215,128 C150,128 140,64 90,64 C40,64 26,150 40,182 C56,230 100,250 140,268 L188,288 C210,298 222,300 245,300 L560,300 C604,300 600,262 585,248 C570,234 545,236 545,215 L545,170 C545,110 562,60 562,8";
    const MEDP = "M190,203 C186,166 250,166 300,172 C340,176 352,160 410,162 C462,164 476,180 474,204 C472,236 420,238 360,236 C300,234 268,248 230,244 C200,241 192,226 190,203Z";
    const verbunden = () => ({ a: tok.filter(t => t.typ === "akt" && t.verb).length, r: tok.filter(t => t.typ === "rep" && t.verb).length });
    const stufe = () => { const { a, r } = verbunden(), d = a - r; if (!a || d < 0) return 0; return d === 0 ? 2 : d === 1 ? 3 : 4; };
    function neu() { tok = TOK0.map(t => ({ ...t, site: null, verb: false })); gewaehlt = null; meldung = ""; zeichne(); }
    const tokPos = t => { if (!t.site) return [t.x, TY]; const s = SITES.find(x => x.id === t.site); return t.verb ? s.v : s.b; };
    function zeichne() {
      const s0 = stufe(), { a, r } = verbunden();
      let g = "";
      // Mediator (Proteinkomplex)
      const medZiel = tok.some(t => t.site && !t.verb);
      g += `<g data-med="1"><path d="${MEDP}" fill="#d8b4e2" stroke="${medZiel ? "#6d28d9" : "#7e5a8c"}" stroke-width="${medZiel ? 4 : 2}" ${medZiel ? 'stroke-dasharray="7 5"' : ""}/>` + txt(332, 208, "Mediator (Proteinkomplex)", { s: 12, f: "#4c1d95" }) + `</g>`;
      // gefaltete DNA
      g += `<path d="${DNA}" fill="none" stroke="#c3cbbf" stroke-width="11" stroke-linecap="round"/>`;
      g += `<path d="M300,36 m-14,2 l28,0" stroke="#fff" stroke-width="13"/><path d="M33,120 l14,0" stroke="#fff" stroke-width="13"/>` + txt(300, 22, "…", { s: 12, f: "#94a3b8" }) + txt(20, 124, "…", { s: 12, f: "#94a3b8", a: "start" });
      // Bindestellen
      SITES.forEach(si => {
        const f = si.typ === "enh" ? "#16a34a" : "#dc2626", frei = !tok.some(t => t.site === si.id);
        g += `<path d="${si.seg}" stroke="${f}" stroke-width="12"/>` + txt(si.lab[0], si.lab[1], si.typ === "enh" ? "Enhancer" : "Silencer", { s: 11, f, a: si.lab[2] });
        const [bx, by] = si.b;
        const sn = si.seg.match(/-?\d+(\.\d+)?/g).map(Number);
        const hx0 = Math.min(sn[0], sn[2], bx - 32) - 14, hx1 = Math.max(sn[0], sn[2], bx + 32) + 14, hy0 = Math.min(sn[1], sn[3], by - 16) - 14, hy1 = Math.max(sn[1], sn[3], by + 16) + 14;
        g += `<rect data-site="${si.id}" x="${hx0}" y="${hy0}" width="${hx1 - hx0}" height="${hy1 - hy0}" rx="10" fill="${gewaehlt && frei ? f : "transparent"}" fill-opacity=".1" ${gewaehlt && frei ? `stroke="${f}" stroke-dasharray="5 4" stroke-width="2"` : ""}/>`;
      });
      // Promotor, Gen
      g += `<path d="M245,300 L283,300" stroke="#16a34a" stroke-width="12"/><path d="M283,300 L345,300" stroke="#e53e3e" stroke-width="12"/><path d="M345,300 L560,300" stroke="#e8c39e" stroke-width="12"/>`;
      g += txt(295, 352, "Promotor mit TATA-Box", { s: 11, f: "#475569" }) + txt(480, 322, "Gen X", { s: 11, f: "#b45309" });
      g += `<path d="M380,276 l46,0" stroke="#1c2633" stroke-width="2"/><path d="M426,271 l9,5 l-9,5z" fill="#1c2633"/>` + txt(440, 280, "Richtung der Transkription", { s: 10, f: "#475569", a: "start", w: 600 });
      // RNA-Polymerase: Zugang symbolisch
      const POS = [[540, 372], [540, 372], [410, 352], [314, 300], [314, 300]];
      const [px, py] = POS[s0];
      if (s0 >= 3) {
        g += `<path d="M276,296 C270,272 300,262 330,266 C356,270 364,282 352,292 L344,294 Z" fill="#fef3c7" stroke="${s0 === 4 ? "#16a34a" : "#b7791f"}" stroke-width="${s0 === 4 ? 3 : 2}"/><path d="M276,304 C272,322 300,330 328,326 C352,322 360,312 352,306 Z" fill="#fef3c7" stroke="${s0 === 4 ? "#16a34a" : "#b7791f"}" stroke-width="${s0 === 4 ? 3 : 2}"/>` + txt(314, 283, "RNA-Pol.", { s: 10, f: "#92400e" });
      } else {
        g += `<ellipse cx="${px}" cy="${py}" rx="38" ry="17" fill="#fef3c7" stroke="#b7791f" stroke-width="2"/>` + txt(px, py + 4, "RNA-Pol.", { s: 10, f: "#92400e" });
        const ax = px - 30, ay = py - 14, zx = 330, zy = 312, mx = (ax + zx) / 2, my = (ay + zy) / 2;
        g += `<path d="M${ax},${ay} L${zx + 6},${zy + 4}" stroke="${s0 === 0 ? "#dc2626" : "#b7791f"}" stroke-width="3" ${s0 ? 'stroke-dasharray="6 5"' : ""}/><path d="M${zx},${zy} l12,-3 l-5,10z" fill="${s0 === 0 ? "#dc2626" : "#b7791f"}"/>`;
        if (s0 === 0) g += `<path d="M${mx - 11},${my - 11} l22,22 M${mx + 11},${my - 11} l-22,22" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>`;
      }
      // Transkriptionsrate
      g += txt(14, 22, "Transkription:", { s: 11, f: "#475569", a: "start" }) + txt(96, 22, ["keine", "sehr selten", "ab und zu", "häufig", "sehr häufig"][s0], { s: 11, f: s0 >= 3 ? "#15803d" : s0 === 0 ? "#dc2626" : "#b7791f", a: "start" });
      g += `<rect x="14" y="30" width="110" height="9" rx="4.5" fill="#e2e8f0"/><rect x="14" y="30" width="${Math.max(3, 110 * s0 / 4)}" height="9" rx="4.5" fill="${s0 >= 3 ? "#16a34a" : s0 === 0 ? "#dc2626" : "#eab308"}"/>`;
      // TF-Ablage und TF
      g += txt(14, TY + 4, "TF:", { s: 12, f: "#475569", a: "start" });
      tok.forEach(t => {
        const [x, y] = drag && drag.id === t.id && drag.bewegt ? [drag.x, drag.y] : tokPos(t), akt = t.typ === "akt";
        const rand = gewaehlt === t.id ? "#1c2633" : t.verb ? "#6d28d9" : akt ? "#15803d" : "#b91c1c";
        g += `<g data-tok="${t.id}"><rect x="${x - 30}" y="${y - 14}" width="60" height="28" rx="${akt ? 14 : 5}" fill="${akt ? "#22c55e" : "#f87171"}" stroke="${rand}" stroke-width="${gewaehlt === t.id || t.verb ? 3.5 : 2}"/>` + txt(x, y + 4, akt ? "Aktivator" : "Repressor", { s: 10, f: "#fff" }) + `</g>`;
      });
      bild.innerHTML = svg(W, H, g);
      let tx = meldung ? `<p><b>${meldung}</b></p>` : "";
      if (!tok.some(t => t.site)) tx += "<p><b>1.</b> Ziehe die Transkriptionsfaktoren (Proteine) von unten an die passende regulatorische Sequenz: Aktivatoren an <b>Enhancer</b>, Repressoren an <b>Silencer</b>. (Oder erst TF antippen, dann die Stelle.) Zum Lösen den TF zurück nach unten ziehen.</p>";
      else if (tok.some(t => t.site && !t.verb)) tx += "<p><b>2.</b> Ziehe den gebundenen TF auf den <b>Mediator</b> (oder tippe ihn an). Durch die gefaltete DNA liegen Enhancer und Silencer, obwohl weit vom Gen entfernt, direkt am Mediator.</p>";
      const bilanz = `Am Mediator: <b>${a} Aktivator${a === 1 ? "" : "en"}</b> und <b>${r} Repressor${r === 1 ? "" : "en"}</b>. `;
      tx += "<p>" + (!a && !r ? "Noch kein TF ist mit dem Mediator verbunden: Die RNA-Polymerase bekommt <b>keinen Zugang</b> zum Promotor, das Gen wird nicht abgelesen."
        : bilanz + (s0 === 0 ? (a ? "Die Repressoren überwiegen: " : "Ohne Aktivator: ") + "Die RNA-Polymerase bekommt <b>keinen Zugang</b> zum Promotor, das Gen wird nicht abgelesen."
          : s0 === 2 ? "Gleich viele: Die RNA-Polymerase kann nur <b>ab und zu</b> am Promotor andocken."
            : "Die Aktivatoren überwiegen: Die RNA-Polymerase sitzt am Promotor, das Gen wird <b>" + (s0 === 4 ? "sehr häufig" : "häufig") + "</b> abgelesen.")) + "</p>";
      text.innerHTML = tx;
    }
    const svgPunkt = e => { const s = bild.querySelector("svg"), p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
    const ziel = e => { const els = document.elementsFromPoint(e.clientX, e.clientY), such = sel => { for (const el of els) { const x = el.closest && el.closest(sel); if (x && bild.contains(x)) return x; } return null; }; const si = such("[data-site]"), tk = such("[data-tok]"); return { site: si && si.dataset.site, med: !!such("[data-med]"), tok: tk && tk.dataset.tok }; };
    function ablegen(id, z) {
      const t = tok.find(x => x.id === id); meldung = "";
      if (z.site && !(t.site && z.med)) {
        const si = SITES.find(x => x.id === z.site);
        if (t.site === si.id) return;
        if (tok.some(x => x.site === si.id && x.id !== id)) { meldung = "Diese Stelle ist schon besetzt."; return; }
        if ((t.typ === "akt") !== (si.typ === "enh")) { meldung = t.typ === "akt" ? "Passt nicht: Aktivatoren binden an Enhancer." : "Passt nicht: Repressoren binden an Silencer."; return; }
        t.site = si.id; t.verb = false; gewaehlt = null; return;
      }
      if (z.unten && t.site) { t.site = null; t.verb = false; gewaehlt = null; meldung = "TF von der DNA gelöst."; return; }
      if (z.med) {
        if (!t.site) { meldung = "Erst an Enhancer oder Silencer binden, dann mit dem Mediator verbinden."; return; }
        t.verb = !t.verb; gewaehlt = null;
        meldung = t.verb ? (t.typ === "akt" ? "Aktivator mit dem Mediator verbunden." : "Repressor mit dem Mediator verbunden.") : "Verbindung zum Mediator gelöst.";
      }
    }
    bild.addEventListener("pointerdown", e => {
      const z = ziel(e);
      if (z.tok) { const p = svgPunkt(e); drag = { id: z.tok, x: p.x, y: p.y, x0: e.clientX, y0: e.clientY, bewegt: false }; bild.setPointerCapture(e.pointerId); return; }
      if (gewaehlt && (z.site || z.med)) { ablegen(gewaehlt, z); zeichne(); }
    });
    bild.addEventListener("pointermove", e => {
      if (!drag) return;
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) drag.bewegt = true;
      if (drag.bewegt) { const p = svgPunkt(e); drag.x = p.x; drag.y = p.y; zeichne(); }
    });
    bild.addEventListener("pointerup", e => {
      if (!drag) return;
      const d = drag; drag = null;
      if (d.bewegt) { const el = bild.querySelector(`[data-tok="${d.id}"]`); if (el) el.style.display = "none"; const z = ziel(e); z.unten = svgPunkt(e).y > TY - 30; ablegen(d.id, z); }
      else {
        const t = tok.find(x => x.id === d.id);
        if (t.site && !t.verb) { t.verb = true; gewaehlt = null; meldung = (t.typ === "akt" ? "Aktivator" : "Repressor") + " mit dem Mediator verbunden."; }
        else if (t.site) { t.site = null; t.verb = false; gewaehlt = null; meldung = "TF von der DNA gelöst."; }
        else { gewaehlt = gewaehlt === d.id ? null : d.id; meldung = gewaehlt ? (t.site ? "Jetzt auf den Mediator tippen (nochmal auf den TF tippen löst ihn)." : "Jetzt auf eine passende Sequenz tippen.") : ""; }
      }
      zeichne();
    });
    reset.onclick = neu;
    neu();
  };

  A.altspleissen = box => A.spleissen(box, true);

  window.ANIM = A;
})();
