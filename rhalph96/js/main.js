{
const D = window.R96;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- icônes ---------- */
const S = 'fill="none" style="stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"';
const ICON = {
  spotify: '<circle cx="12" cy="12" r="11"/><path d="M6.5 9.3c3.8-1.1 7.9-.7 11 1.1M7.2 12.5c3-.8 6.3-.5 8.8 1M7.9 15.5c2.4-.6 4.8-.4 6.8.8" fill="none" style="stroke:#0b0712;stroke-width:1.8;stroke-linecap:round"/>',
  appleMusic: '<path d="M19.5 2.5v12.8a3.4 3.4 0 1 1-2.2-3.2V7.2l-8.3 1.9v8.2a3.4 3.4 0 1 1-2.2-3.2V4.8z"/>',
  deezer: '<rect x="1" y="16" width="4.5" height="3" rx=".6"/><rect x="6.6" y="16" width="4.5" height="3" rx=".6"/><rect x="6.6" y="12" width="4.5" height="3" rx=".6"/><rect x="12.4" y="16" width="4.5" height="3" rx=".6"/><rect x="12.4" y="12" width="4.5" height="3" rx=".6"/><rect x="12.4" y="8" width="4.5" height="3" rx=".6"/><rect x="18.1" y="16" width="4.5" height="3" rx=".6"/><rect x="18.1" y="12" width="4.5" height="3" rx=".6"/><rect x="18.1" y="8" width="4.5" height="3" rx=".6"/><rect x="18.1" y="4" width="4.5" height="3" rx=".6"/>',
  youtube: '<path fill-rule="evenodd" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/>',
  audiomack: '<rect x="1" y="10" width="2.4" height="4" rx="1.2"/><rect x="5" y="6" width="2.4" height="12" rx="1.2"/><rect x="9" y="3" width="2.4" height="18" rx="1.2"/><rect x="13" y="7" width="2.4" height="10" rx="1.2"/><rect x="17" y="4.5" width="2.4" height="15" rx="1.2"/><rect x="21" y="9" width="2.4" height="6" rx="1.2"/>',
  instagram: `<g ${S}><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/></g><circle cx="17.4" cy="6.6" r="1.3"/>`,
  tiktok: '<path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7A4.6 4.6 0 0 1 16.6 2z"/>',
  email: `<g ${S}><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></g>`,
  whatsapp: `<g ${S}><path d="M3.5 20.5l1.3-4.4A8.6 8.6 0 1 1 8 19.3z"/><path d="M9 8.6c0 3 2.6 6.3 6 6.6l1.2-1.4-1.9-1-1 .8a5 5 0 0 1-2.4-2.4l.8-1-1-1.9z" style="stroke-width:1.4"/></g>`,
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ""}</svg>`;
const L = D.liens;
const PLAT = [
  ["spotify", "Spotify", "Écouter"], ["appleMusic", "Apple Music", "Écouter"], ["deezer", "Deezer", "Écouter"],
  ["youtube", "YouTube", "Les clips"], ["audiomack", "Audiomack", "Écouter"], ["instagram", "Instagram", "@rhalph_96"],
  ["tiktok", "TikTok", "Suivre"],
];
const live = PLAT.filter(([k]) => L[k]);

/* ---------- routeur : #accueil #infos #pensees #contact ---------- */
const ROUTES = ["accueil", "infos", "pensees", "contact"];
const TITLES = { accueil: "Rhalph 96 — Site officiel", infos: "Infos — Rhalph 96", pensees: "Mes Pensées — Rhalph 96", contact: "Contact — Rhalph 96" };
function route() {
  const h = location.hash.slice(1);
  const r = ROUTES.includes(h) ? h : "accueil";
  $$(".view").forEach(v => (v.hidden = v.dataset.view !== r));
  $$(".nav a").forEach(a => {
    const on = a.dataset.route === r;
    a.classList.toggle("on", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  document.title = TITLES[r];
  closeMenu();
  if (ROUTES.includes(h) || !h) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  if (r === "infos") drawWorld();
  reveal();
}
addEventListener("hashchange", route);

const burger = $("#burger"), nav = $("#nav");
function closeMenu() { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
burger.addEventListener("click", () => {
  const o = !nav.classList.contains("open");
  nav.classList.toggle("open", o);
  burger.setAttribute("aria-expanded", String(o));
});

/* ---------- photos : si le fichier manque, la pochette dessinée reste ---------- */
function photo(img, src) {
  if (!src) return img.remove();
  img.onerror = () => img.remove();
  img.src = src;
}

/* ---------- pochettes générées ---------- */
const TONES = [["#7b2cff", "#2a0f55"], ["#1c0f2e", "#7b2cff"], ["#c9b0ff", "#3b1670"], ["#4a1a99", "#0b0712"], ["#9a5cff", "#1a0b2e"], ["#2a0f55", "#c9b0ff"]];
function art(s, i) {
  const [a, b] = TONES[i % TONES.length];
  const k = i % 4;
  let g = "";
  if (k === 0) for (let r = 14; r < 120; r += 9) g += `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${b}" stroke-opacity=".55"/>`;
  if (k === 1) for (let x = -200; x < 200; x += 16) g += `<path d="M${x} 200 L${x + 200} 0" stroke="${b}" stroke-width="6" stroke-opacity=".6"/>`;
  if (k === 2) g = `<circle cx="150" cy="60" r="70" fill="${b}"/><circle cx="150" cy="60" r="40" fill="${a}"/>`;
  if (k === 3) for (let y = 10; y < 200; y += 14) g += `<rect x="0" y="${y}" width="${40 + ((y * 37) % 150)}" height="6" fill="${b}" opacity=".7"/>`;
  const img = s.cover ? `<img src="${esc(s.cover)}" alt="" loading="lazy" onerror="this.remove()">` : "";
  return `<div class="art">${img}<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="200" fill="${a}"/>${g}</svg>
    <span class="by">RHALPH 96</span><span class="t">${esc(s.titre)}</span></div>`;
}

/* ---------- ACCUEIL ---------- */
$("#heroLieu").textContent = `${D.artiste.ville} · ${D.artiste.pays}`;
$("#heroAccroche").textContent = D.artiste.accroche;
photo($("#heroPhoto"), D.artiste.photo);
photo($("#bioPhoto"), D.artiste.photoInfos || D.artiste.photo);

const firstListen = L.spotify || L.appleMusic || L.youtube;
$("#listenTop").href = firstListen;
const latest = D.sons[0];
$("#ctaListen").href = latest.lien;
if (D.artiste.banniere) $(".hero").style.setProperty("--banner", `url("${new URL(D.artiste.banniere, location.href).href}")`);
$("#heroPlats").innerHTML = live.filter(([k]) => k !== "instagram").map(([k, n]) =>
  `<li><a href="${esc(L[k])}" target="_blank" rel="noopener">${ico(k)}${n}</a></li>`).join("");

{ // sillons du vinyle + lignes de la pochette
  let g = "";
  for (let r = 78; r < 196; r += 4.5) g += `<circle cx="200" cy="200" r="${r}"/>`;
  $("#grooves").innerHTML = g;
  let c = "";
  for (let r = 90; r < 260; r += 12) c += `<circle cx="150" cy="150" r="${r}" stroke-opacity="${(1 - (r - 90) / 190).toFixed(2)}"/>`;
  $("#coverLines").innerHTML = c;
}

const tick = D.sons.map(s => `<span>${esc(s.titre)}</span><i></i>`).join("");
$("#ticker").innerHTML = `<div style="display:flex">${tick}</div><div style="display:flex">${tick}</div>`;

const nSingles = D.sons.filter(s => !/feat/i.test(s.type)).length;
const nFeats = D.sons.length - nSingles;
const STATS = [
  [nSingles, "singles sortis"],
  [nFeats, nFeats > 1 ? "featurings" : "featuring"],
  [D.videos.length, "clips & visuels"],
  [242, "Pointe-Noire, Congo"],
];
$("#stats").innerHTML = STATS.map(([n, t]) => `<li><b data-n="${n}">${n}</b><span>${esc(t)}</span></li>`).join("");

$("#latest").innerHTML = `${art(latest, 0)}<div>
  <span class="tag">${esc(latest.type)}</span>
  <h3>${esc(latest.titre)}</h3>
  ${latest.avec ? `<p class="meta">avec ${esc(latest.avec)}</p>` : ""}
  ${latest.date ? `<p>Sorti le ${esc(latest.date)}</p>` : ""}
  <div class="row"><a class="btn" href="${esc(latest.lien)}" target="_blank" rel="noopener">Écouter maintenant</a>
  ${L.spotify ? `<a class="btn btn-ghost" href="${esc(L.spotify)}" target="_blank" rel="noopener">${ico("spotify")}Spotify</a>` : ""}</div></div>`;

$("#ytMore").href = L.youtube;
$("#clips").innerHTML = D.videos.map((v, i) => {
  const inner = `<div class="thumb"><div class="poster">RHALPH<br>96</div>
      ${v.thumb || v.id ? `<img src="${esc(v.thumb || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
      <span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>
    <h3>${esc(v.titre)}</h3><p>${esc(v.artistes)}</p>`;
  return v.id
    ? `<button class="clip" type="button" data-v="${i}" aria-label="Lire le clip ${esc(v.titre)}">${inner}</button>`
    : `<a class="clip" href="${esc(v.lien || L.youtube)}" target="_blank" rel="noopener">${inner}</a>`;
}).join("");
$("#clips").addEventListener("click", e => {
  const b = e.target.closest("button[data-v]");
  if (!b) return;
  const v = D.videos[b.dataset.v];
  $("#playerFrame").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0"
    title="${esc(v.titre)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  $("#playerLink").href = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
  openModal("#player", b);
});

/* ---------- galerie + visionneuse ---------- */
const G = D.galerie || [];
$("#igMore").href = L.instagram || L.youtube;
$("#gal").innerHTML = G.map((g, i) => `<button class="gi" type="button" data-g="${i}" aria-label="Agrandir : ${esc(g.legende)}">
  <img src="${esc(g.src)}" alt="${esc(g.legende)}" loading="lazy" onerror="this.parentNode.remove()"><span>${esc(g.legende)}</span></button>`).join("");
let gi = 0;
function showG(i) {
  gi = (i + G.length) % G.length;
  $("#lbImg").src = G[gi].src; $("#lbImg").alt = G[gi].legende;
  $("#lbCap").textContent = `${G[gi].legende} · ${gi + 1}/${G.length}`;
}
$("#gal").addEventListener("click", e => {
  const b = e.target.closest("[data-g]");
  if (!b) return;
  showG(+b.dataset.g); openModal("#lightbox", b);
});
$("#lbPrev").addEventListener("click", () => showG(gi - 1));
$("#lbNext").addEventListener("click", () => showG(gi + 1));
$("#lbImg").addEventListener("click", () => showG(gi + 1));
addEventListener("keydown", e => {
  if ($("#lightbox").hidden) return;
  if (e.key === "ArrowLeft") showG(gi - 1);
  if (e.key === "ArrowRight") showG(gi + 1);
});

/* ---------- INFOS ---------- */
$("#bioText").innerHTML = D.bio.map(p => `<p>${esc(p)}</p>`).join("");
$("#timeline").innerHTML = D.parcours.map(p => `<li><b>${esc(p.quand)}</b><span>${esc(p.quoi)}</span></li>`).join("");

function disco(f) {
  $("#disco").innerHTML = D.sons.map((s, i) => ({ s, i }))
    .filter(({ s }) => f === "tout" || (f === "feat") === /feat/i.test(s.type))
    .map(({ s, i }) => `<a class="track" href="${esc(s.lien)}" target="_blank" rel="noopener">${art(s, i)}
      <h3>${esc(s.titre)}</h3><p><span class="ty">${esc(s.type)}</span>${s.date ? " · " + esc(s.date) : ""}</p>
      ${s.avec ? `<p>avec ${esc(s.avec)}</p>` : ""}</a>`).join("");
}
disco("tout");
$(".filters").addEventListener("click", e => {
  const c = e.target.closest(".chip");
  if (!c) return;
  $$(".chip").forEach(x => x.classList.toggle("on", x === c));
  disco(c.dataset.f);
});

$("#countries").innerHTML = D.pays.map(p => `<li class="${p.maison ? "home" : ""}"><b>${esc(p.code)}</b>${esc(p.nom)}${p.maison ? " · maison" : ""}</li>`).join("");
$("#paysNote").hidden = !D.paysAConfirmer;

const wsvg = $("#worldSvg");
function drawWorld() {
  const W = wsvg.clientWidth, H = wsvg.clientHeight;
  if (!W || !H) return;
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - (W < 420 ? 44 : 64);
  const out = D.pays.filter(p => !p.maison);
  const home = D.pays.find(p => p.maison) || { code: "CG" };
  let s = "";
  for (let r = R * 0.33; r <= R + 1; r += R / 3) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2c1c42" stroke-dasharray="3 6"/>`;
  out.forEach((p, i) => {
    const a = -Math.PI / 2 + (i / out.length) * Math.PI * 2;
    const d = R * (i % 2 ? 0.78 : 1);
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    const mx = cx + Math.cos(a + 0.35) * d * 0.55, my = cy + Math.sin(a + 0.35) * d * 0.55;
    s += `<path d="M${cx} ${cy} Q${mx} ${my} ${x} ${y}" fill="none" stroke="#7b2cff" stroke-width="1.6" stroke-opacity=".7"/>
      <circle cx="${x}" cy="${y}" r="${W < 420 ? 17 : 22}" fill="#1c0f2e" stroke="#9a5cff" stroke-width="1.5"/>
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="${W < 420 ? 11 : 13}" fill="#f4effb">${esc(p.code)}</text>`;
  });
  s += `<circle cx="${cx}" cy="${cy}" r="${R * 0.2}" fill="#7b2cff" fill-opacity=".18"/>
    <circle cx="${cx}" cy="${cy}" r="${W < 420 ? 28 : 36}" fill="#7b2cff"/>
    <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Anton" font-size="${W < 420 ? 18 : 22}" fill="#fff">${esc(home.code)}</text>
    <text x="${cx}" y="${cy + (W < 420 ? 48 : 60)}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="13" fill="#c9b0ff">${esc(D.artiste.ville)}</text>`;
  wsvg.innerHTML = s;
}
const worldRO = new ResizeObserver(drawWorld);
worldRO.observe(wsvg);

/* ---------- PENSÉES ---------- */
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const fdate = d => { const [y, m, j] = String(d || "").split("-").map(Number); return y && m ? `${j ? j + " " : ""}${MOIS[m - 1]} ${y}` : ""; };
const notes = [...D.pensees].sort((a, b) => String(b.date).localeCompare(String(a.date)));
function renderNotes(q = "") {
  const t = q.trim().toLowerCase();
  const list = notes.filter(n => !t || [n.titre, n.resume, n.theme].join(" ").toLowerCase().includes(t));
  $("#notes").innerHTML = list.map(n => `<button class="note-card" type="button" data-i="${notes.indexOf(n)}">
      ${n.theme ? `<span class="tag">${esc(n.theme)}</span>` : ""}
      <h3>${esc(n.titre)}</h3><p>${esc(n.resume)}</p>
      <span class="nf"><span>${esc(fdate(n.date))} · PDF</span><span>Lire →</span></span></button>`).join("");
  $("#notesEmpty").hidden = list.length > 0;
  if (!notes.length) { $("#notesEmpty").textContent = "Les premiers textes arrivent bientôt."; $("#notesEmpty").hidden = false; }
}
renderNotes();
$("#q").addEventListener("input", e => renderNotes(e.target.value));
$("#notes").addEventListener("click", e => {
  const c = e.target.closest(".note-card");
  if (c) openReader(notes[c.dataset.i], c);
});

let pdfLib = null, pdfDoc = null, zoom = 1;
function loadPdfJs() {
  if (pdfLib) return Promise.resolve(pdfLib);
  return new Promise((ok, ko) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.onload = () => {
      pdfLib = window.pdfjsLib;
      pdfLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      ok(pdfLib);
    };
    s.onerror = ko;
    document.head.appendChild(s);
  });
}
async function renderPdf() {
  const body = $("#readerBody");
  const w = Math.min(body.clientWidth - 24, 820);
  body.innerHTML = "";
  for (let p = 1; p <= pdfDoc.numPages; p++) {
    const page = await pdfDoc.getPage(p);
    const base = page.getViewport({ scale: 1 });
    const scale = (w / base.width) * zoom;
    const vp = page.getViewport({ scale: scale * (devicePixelRatio || 1) });
    const cv = document.createElement("canvas");
    cv.width = vp.width; cv.height = vp.height;
    cv.style.width = vp.width / (devicePixelRatio || 1) + "px";
    cv.setAttribute("aria-label", `Page ${p} sur ${pdfDoc.numPages}`);
    body.appendChild(cv);
    await page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
  }
}
async function openReader(n, from) {
  zoom = 1; $("#zVal").textContent = "100%";
  $("#readerTitle").textContent = n.titre;
  $("#readerTag").textContent = [n.theme, fdate(n.date)].filter(Boolean).join(" · ");
  $("#dl").href = n.fichier;
  $("#dl").setAttribute("download", n.fichier.split("/").pop());
  const body = $("#readerBody");
  body.innerHTML = '<p class="loading">Ouverture du texte…</p>';
  openModal("#reader", from);
  try {
    const lib = await loadPdfJs();
    pdfDoc = await lib.getDocument(n.fichier).promise;
    await renderPdf();
  } catch (err) {
    pdfDoc = null;
    body.innerHTML = `<iframe src="${esc(n.fichier)}" title="${esc(n.titre)}"></iframe>
      <p class="loading">Le texte ne s'affiche pas ? <a href="${esc(n.fichier)}" target="_blank" rel="noopener">Ouvre le PDF dans un nouvel onglet</a>.</p>`;
  }
}
function setZoom(d) {
  if (!pdfDoc) return;
  zoom = Math.min(2.5, Math.max(0.5, Math.round((zoom + d) * 100) / 100));
  $("#zVal").textContent = Math.round(zoom * 100) + "%";
  renderPdf();
}
$("#zIn").addEventListener("click", () => setZoom(0.25));
$("#zOut").addEventListener("click", () => setZoom(-0.25));

/* ---------- CONTACT ---------- */
const handle = (k, url) => {
  if (k === "instagram") return "@rhalph_96";
  if (k === "youtube") return "@RHALPH96";
  if (k === "email") return url;
  if (k === "whatsapp") return url;
  return "Rhalph 96";
};
const contactKeys = [["instagram", "Instagram"], ["youtube", "YouTube"], ["tiktok", "TikTok"], ["spotify", "Spotify"], ["appleMusic", "Apple Music"], ["deezer", "Deezer"], ["audiomack", "Audiomack"]];
$("#socials").innerHTML = contactKeys.filter(([k]) => L[k]).map(([k, n]) =>
  `<a class="social" href="${esc(L[k])}" target="_blank" rel="noopener">${ico(k)}<div><b>${n}</b><span>${esc(handle(k))}</span></div></a>`).join("")
  + (L.email ? `<a class="social" href="mailto:${esc(L.email)}">${ico("email")}<div><b>E-mail</b><span>${esc(L.email)}</span></div></a>` : "")
  + (L.whatsapp ? `<a class="social" href="https://wa.me/${esc(L.whatsapp.replace(/\D/g, ""))}" target="_blank" rel="noopener">${ico("whatsapp")}<div><b>WhatsApp</b><span>${esc(L.whatsapp)}</span></div></a>` : "");
$("#dmBtn").href = "https://ig.me/m/rhalph_96";
if (L.email) {
  $("#mailLine").hidden = false;
  $("#mailLine").textContent = `Ou par e-mail : ${L.email}`;
}
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); };
$("#copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("@rhalph_96"); toast("@rhalph_96 copié"); }
  catch { toast("Copie impossible : note @rhalph_96"); }
});

$("#footLinks").innerHTML = live.map(([k, n]) => `<li><a href="${esc(L[k])}" target="_blank" rel="noopener" aria-label="${n}">${ico(k)}</a></li>`).join("");
$("#year").textContent = new Date().getFullYear();

/* ---------- fenêtres ---------- */
let lastFocus = null;
function openModal(sel, from) {
  lastFocus = from || document.activeElement;
  const m = $(sel);
  m.hidden = false;
  document.body.style.overflow = "hidden";
  $("[data-close]", m).focus();
}
function closeModal(m) {
  m.hidden = true;
  document.body.style.overflow = "";
  if (m.id === "player") $("#playerFrame").innerHTML = "";
  lastFocus && lastFocus.focus();
}
$$(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
});
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  const m = $$(".modal").find(x => !x.hidden);
  if (m) closeModal(m); else closeMenu();
});

/* ---------- apparition + compteurs ---------- */
$$(".band>*, .clip, .track, .note-card, .social, .gi").forEach(el => el.classList.add("rv"));
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  io.unobserve(e.target);
  $$("[data-n]", e.target).forEach(count);
}), { threshold: 0.12 }) : null;
function reveal() {
  $$(".rv:not(.in)").forEach(el => (io && !reduce ? io.observe(el) : el.classList.add("in")));
}
function count(b) {
  if (reduce) return;
  const n = +b.dataset.n, t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

route();
}
