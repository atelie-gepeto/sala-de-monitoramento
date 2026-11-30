/* Painel sob medida para e-commerce · réplica estática das telas internas.
   Sem backend, sem rede, sem login: toda ação com efeito externo mostra o aviso de demonstração. */
(function () {
  "use strict";
  const D = window.DEMO;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const fmt = (iso) => { const d = new Date(iso); return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) + " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); };
  const rel = (ms) => ms < D.H ? `há ${Math.round(ms / D.M)} min` : ms < 24 * D.H ? `há ${Math.floor(ms / D.H)} h` : `há ${Math.floor(ms / (24 * D.H))} d`;
  const itemById = (id) => D.items.find((i) => i.id === id);

  /* ícones (traço simples, no estilo do original) */
  const P = {
    pkg: '<path d="M16.5 9.4 7.5 4.2M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    warn: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M8 16H3v5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    boxes: '<rect x="3" y="12" width="8" height="8" rx="1"/><rect x="13" y="12" width="8" height="8" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0l-9 9"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
    back: '<path d="m12 19-7-7 7-7M19 12H5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4z"/>',
    drive: '<path d="M22 12H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1zM6 16h.01M10 16h.01"/>',
    store: '<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4M2 7h20M22 7v3a2 2 0 0 1-4 0V7M18 10a2 2 0 0 1-4 0V7M14 10a2 2 0 0 1-4 0V7M10 10a2 2 0 0 1-4 0V7M6 10a2 2 0 0 1-4 0V7"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    link: '<path d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 1 1 0 10h-2M8 12h8"/>',
    pen: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4M2 6h4M2 10h4M2 14h4M2 18h4M21.4 5.6a2.1 2.1 0 1 0-3-3L12 9l-1 4 4-1z"/>',
    load: '<path d="M21 12a9 9 0 1 1-6.2-8.6"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  };
  const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

  /* desenho genérico da peça (no lugar das fotos reais) */
  const PART = {
    mirror: '<rect x="18" y="22" width="64" height="44" rx="14" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="25" y="28" width="50" height="32" rx="10" fill="#e2e8f0"/><path d="M40 66 L36 84 L52 84 L50 66" fill="#94a3b8"/><rect x="20" y="40" width="10" height="4" rx="2" fill="#f97316"/>',
    lamp: '<path d="M14 34 Q50 14 86 30 L80 70 Q48 80 18 66 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><circle cx="38" cy="48" r="12" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="64" cy="48" r="9" fill="#fff" stroke="#94a3b8" stroke-width="2"/><path d="M22 62 Q50 70 78 60" stroke="#f97316" stroke-width="3" fill="none"/>',
    pad: '<rect x="14" y="30" width="34" height="40" rx="8" fill="#475569"/><rect x="18" y="36" width="26" height="28" rx="5" fill="#94a3b8"/><rect x="52" y="30" width="34" height="40" rx="8" fill="#475569"/><rect x="56" y="36" width="26" height="28" rx="5" fill="#94a3b8"/>',
    filter: '<rect x="16" y="26" width="68" height="48" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' + Array.from({ length: 9 }, (_, i) => `<path d="M${24 + i * 6.5} 30 V70" stroke="#cbd5e1" stroke-width="3"/>`).join("") + '<rect x="16" y="26" width="68" height="6" fill="#f97316"/>',
    bumper: '<path d="M8 40 Q50 26 92 40 L90 64 Q50 74 10 64 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="34" y="50" width="32" height="9" rx="3" fill="#475569"/><circle cx="20" cy="54" r="4" fill="#475569"/><circle cx="80" cy="54" r="4" fill="#475569"/>',
    sensor: '<rect x="44" y="18" width="12" height="30" rx="3" fill="#94a3b8"/><path d="M38 48 h24 l-4 10 h-16z" fill="#475569"/><rect x="46" y="58" width="8" height="22" rx="2" fill="#cbd5e1" stroke="#64748b"/>',
  };
  const part = (k) => `<svg class="part" viewBox="0 0 100 100" aria-hidden="true">${PART[k] || PART.sensor}</svg>`;

  /* aviso de demonstração */
  function toast(title, text) {
    const w = $("#toasts");
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.innerHTML = `<b>${esc(title)}</b><span class="muted">${esc(text || "")}</span>`;
    w.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }
  const DEMO_MSG = "Demonstração: nada foi gravado nem enviado. No sistema real, esta ação só acontece com aprovação humana.";

  /* estado da demo */
  const S = {
    pending: D.questions.map((q) => ({ ...q, cur: q.draft })),
    answered: D.answered.slice(),
    qTab: "pending", qFilter: "Todas",
    results: null, review: null,
    conv: null, chat: [],
    dismissed: [],
  };

  function setTheme(t, save) {
    document.documentElement.setAttribute("data-theme", t);
    if (save) try { localStorage.setItem("demo-painel-tema", t); } catch (e) { /* sem armazenamento */ }
    $("#theme").innerHTML = ic(t === "dark" ? "sun" : "moon");
  }

  /* ---------- Catálogo ---------- */
  function savedList(filter = "") {
    const f = filter.toLowerCase();
    const list = D.items.filter((i) => !f || i.oem.toLowerCase().includes(f) || i.title.toLowerCase().includes(f));
    if (!list.length) return `<div style="padding:36px;text-align:center"><p style="margin:0;font-weight:500">Nenhuma ficha encontrada.</p></div>`;
    return `<ul class="list">${list.map((i) => `<li data-open-item="${i.id}">
      <span class="mono ell" style="font-size:13px">${esc(i.oem)}</span>
      <span class="ell">${esc(i.title)}</span>
      <span class="x" style="display:flex;align-items:center;gap:10px;font-size:12px;color:var(--muted-fg)">
        ${i.drive ? `<span title="Ficha no Drive" style="color:var(--green)">${ic("folder")}</span>` : ""}
        ${i.bling ? `<span title="Produto no Bling" style="color:var(--orange)">${ic("boxes")}</span>` : ""}
        <span class="tag-s">${i.condition}</span><span>${fmt(i.updated)}</span></span></li>`).join("")}</ul>`;
  }

  function catalogPage() {
    if (S.review) return reviewPage();
    const r = S.results;
    const top = `<div class="${r ? "" : "cat-hero"}">
        <h1 class="h1" style="${r ? "" : "font-size:clamp(34px,6vw,58px)"}">Catálogo</h1>
        <p class="lead">Busque pelo código OEM ou por texto. Procuramos nas fichas salvas, nas pastas do Google Drive e a IA completa o resto — você revisa tudo antes de publicar.</p>
        <form class="search ${r ? "left" : ""}" id="search">${ic("search")}
          <input id="q" value="${esc(r ? r.q : "")}" placeholder="Código OEM (ex.: VX-87910-A21) ou texto (ex.: Aurora 2019 retrovisor)" aria-label="Buscar peça">
          <button class="btn" type="submit">Buscar</button></form></div>`;
    let res = "";
    if (r) {
      res = `<div class="stack-s">
        <div class="row-between"><p class="muted" style="margin:0">Resultados para <strong style="color:var(--fg)">“${esc(r.q)}”</strong></p>
          <button class="btn outline" data-ai>${ic("spark")} Montar ficha sem pasta (IA)</button></div>
        <section><div class="sec-h"><h2>Fichas salvas</h2><span class="mono muted" style="font-size:12px">${r.local.length}</span></div>
          ${r.local.length ? `<div class="cards3">${r.local.map((i) => `<button class="res" data-open-item="${i.id}">
            <div class="ok-lbl">${ic("ok", "sm")} Ficha salva</div>
            <div class="mono" style="margin-top:8px;font-size:13px">${esc(i.oem)}</div>
            <div class="muted" style="margin-top:4px;font-size:13px">${esc(i.title)}</div></button>`).join("")}</div>`
            : `<p class="muted" style="margin:0">Nenhuma ficha salva com esse código ou termo.</p>`}</section>
        <section style="margin-top:28px"><div class="sec-h"><h2>Pastas no Google Drive</h2><span class="mono muted" style="font-size:12px">${D.folders.length}</span></div>
          <div class="cards3">${D.folders.map((f) => `<button class="res" data-open-folder="${f.id}">
            <div style="display:flex;align-items:center;gap:8px;color:var(--orange)">${ic("folder")}<span class="ell" style="font-weight:500;color:var(--fg)">${esc(f.name)}</span></div>
            <div class="muted ell" style="font-size:12px;margin-top:4px">${esc(f.path)}</div>
            <div class="meta"><span>${ic("image", "sm")} ${f.images} imagens</span><span>${ic("file", "sm")} ${f.notes} .txt</span>
              ${f.ficha ? '<span class="pill-ok">ficha_tecnica.txt</span>' : ""}<span style="margin-left:auto">${fmt(f.modified)}</span></div></button>`).join("")}</div></section></div>`;
    }
    return `<div class="page stack">${top}${res}
      <section class="stack-s"><div class="row-between"><div><h2 style="font-size:17px">Fichas salvas</h2>
        <p class="muted" style="margin:2px 0 0;font-size:12px">Fichas revisadas que alimentam as respostas do Mercado Livre.</p></div>
        <input class="inp" id="filter" placeholder="Filtrar por OEM ou título" style="max-width:280px"></div>
        <div class="card" id="saved" style="overflow:hidden">${savedList()}</div></section></div>`;
  }

  /* ---------- Revisão da ficha ---------- */
  function openReview(mode, id) {
    const folder = mode === "folder" ? D.folders.find((f) => f.id === id) : null;
    const item = mode === "item" ? itemById(id) : folder && folder.item ? itemById(folder.item) : null;
    const base = item || { oem: folder ? folder.name.split(" - ")[0] : (S.results ? S.results.q : ""), part: "Retrovisor externo", kind: "mirror", condition: null, side: null, position: null, brand: "", alt: [], title: "", description: "" };
    const animate = mode !== "item";
    S.review = {
      mode, folder, kind: base.kind,
      f: { oem: base.oem, part: base.part, brand: base.brand, alt: base.alt.join(", "), condition: base.condition, side: base.side, position: base.position,
        title: animate ? "" : base.title, description: animate ? "" : base.description },
      final: base,
      compat: animate ? [] : D.compatFresh.map((r) => ({ ...r, ok: true })),
      stage: null, done: animate ? [] : ["Ficha carregada do catálogo"],
    };
    render();
    if (animate) runAi();
  }

  function runAi() {
    const R = S.review;
    const steps = [];
    if (R.folder) steps.push(["drive", "Abrindo pasta no Drive…", "Pasta carregada", 900]);
    if (R.folder) steps.push(["extract", "Lendo etiquetas com IA…", `Etiquetas lidas (${R.folder.images} imagens)`, 1500]);
    steps.push(["enrich", "Sugerindo compatibilidade, título e descrição…", "IA sugeriu 2 veículo(s)", 1500]);
    let i = 0;
    const next = () => {
      if (S.review !== R) return;
      if (i > 0) {
        const [k, , done] = steps[i - 1];
        R.done.push(done);
        if (k === "extract") { R.f.condition = R.final.condition; R.f.side = R.final.side; R.f.position = R.final.position; R.compat = [{ ...D.compatFresh[0] }]; }
        if (k === "enrich") {
          R.f.title = R.final.title || "Retrovisor Externo Direito Elétrico Sedan Aurora 2018 2021";
          R.f.description = R.final.description || "Retrovisor externo direito, acionamento elétrico.";
          if (!R.compat.length) R.compat = [{ ...D.compatFresh[0] }];
          R.compat = R.compat.concat(D.compatFresh.slice(1).map((r) => ({ ...r })));
        }
      }
      if (i >= steps.length) { R.stage = null; render(); return; }
      R.stage = steps[i][1];
      render();
      const wait = steps[i][3];
      i += 1;
      setTimeout(next, wait);
    };
    next();
  }

  const seg = (name, opts, val) => `<div class="seg" role="group">${opts.map((o) => `<button type="button" class="${val === o ? "on" : ""}" data-seg="${name}" data-v="${o}">${o}</button>`).join("")}</div>`;

  function reviewPage() {
    const R = S.review, f = R.f;
    const pending = R.compat.filter((r) => r.src === "ia" && !r.ok).length;
    const over = f.title.length > 60;
    const photos = R.folder ? Array.from({ length: Math.min(R.folder.images, 4) }, (_, k) => `<div class="photo">${part(R.kind)}<span class="cap">${k === 0 ? "etiqueta-01.jpg" : `foto-0${k + 1}.jpg`}</span></div>`).join("")
      : `<div class="photo">${part(R.kind)}<span class="cap">sem pasta</span></div>`;
    const ia = (txt) => (R.stage === null && R.done.length && R.folder ? txt : "");
    return `<div class="page stack-s" style="padding-bottom:10px">
      <div class="row-between" style="align-items:flex-start">
        <div><button class="btn ghost sm" data-back style="margin-left:-10px">${ic("back")} Voltar à busca</button>
          <h1 class="h1" style="font-size:clamp(26px,4vw,38px);margin-top:6px">Revisão da ficha</h1>
          <p class="muted" style="margin:6px 0 0;font-size:13.5px">${R.folder ? `Pasta: <strong style="color:var(--fg)">${esc(R.folder.name)}</strong> <a href="#" data-demo>Abrir no Drive ${ic("ext", "sm")}</a>` : R.mode === "item" ? `Ficha salva: <strong style="color:var(--fg)">${esc(f.oem)}</strong>` : "Sem pasta no Drive — dados sugeridos pela IA e preenchimento manual."}</p>
          <div class="ai-status">${R.done.map((d) => `<span class="ai-done">${ic("ok", "sm")} ${esc(d)}</span>`).join("")}
            ${R.stage ? `<span class="ai-run">${ic("load", "sm spin")} ${esc(R.stage)}</span>` : ""}</div></div>
        ${R.folder ? `<button class="btn outline" data-reanalyze ${R.stage ? "disabled" : ""}>${ic("refresh")} Reanalisar com IA</button>` : ""}
      </div>
      <div class="rev-grid">
        <div><section class="panel"><div class="panel-h"><div><div class="panel-t">Fotos</div><div class="panel-s">${R.folder ? R.folder.images + " imagem(ns)" : "nenhuma imagem"}</div></div></div>
            <div class="photos">${photos}</div></section>
          ${R.folder && R.folder.notes ? `<section class="panel"><div class="panel-h"><div class="panel-t">Notas (.txt)</div></div>
            <div class="note"><div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:500"><span style="color:var(--orange)">${ic("file", "sm")}</span> anotacoes.txt</div><pre>${esc(D.note)}</pre></div></section>` : ""}</div>
        <div><section class="panel"><div class="panel-h"><div class="panel-t">Anúncio</div></div>
            <div class="lbl-row"><span class="lbl">Título do anúncio<b> *</b></span><span class="mono" style="font-size:12px;color:${over ? "var(--red)" : "var(--muted-fg)"}">${f.title.length}/60</span></div>
            <input class="inp ${over ? "bad" : ""}" data-f="title" value="${esc(f.title)}" placeholder="${R.stage ? "Gerando sugestão…" : "Peça + Lado/Posição + Montadora/Modelo + Anos"}">
            ${over ? '<p style="margin:4px 0 0;font-size:12px;color:var(--red)">Título acima do limite do Mercado Livre</p>' : ""}
            <div class="lbl-row" style="margin-top:16px"><span class="lbl">Descrição</span></div>
            <textarea class="ta" rows="6" data-f="description" placeholder="Descrição padronizada, sem telefone, links ou contatos externos.">${esc(f.description)}</textarea></section>
          <section class="panel"><div class="panel-h"><div class="panel-t">Atributos</div></div>
            <div class="form2">
              <div><div class="lbl-row"><span class="lbl">Part Number / OEM<b> *</b></span><span class="hint">${ia("IA: etiqueta-01.jpg · 97%")}</span></div><input class="inp mono" data-f="oem" value="${esc(f.oem)}"></div>
              <div><div class="lbl-row"><span class="lbl">Marca</span></div><input class="inp" data-f="brand" value="${esc(f.brand)}" placeholder="Ex.: original, genérica"></div>
              <div><div class="lbl-row"><span class="lbl">Peça</span><span class="hint">${ia("IA: anotacoes.txt · 90%")}</span></div><input class="inp" data-f="part" value="${esc(f.part)}"></div>
              <div><div class="lbl-row"><span class="lbl">Códigos alternativos</span></div><input class="inp" data-f="alt" value="${esc(f.alt)}" placeholder="Separados por vírgula"></div>
              <div><div class="lbl-row"><span class="lbl">Condição<b> *</b></span><span class="hint">${ia("IA sugere: Novo")}</span></div>${seg("condition", ["Novo", "Usado"], f.condition)}</div>
              <div class="stack-s"><div><div class="lbl-row"><span class="lbl">Lado</span><span class="hint">${ia("IA: etiqueta-01.jpg · 92%")}</span></div>${seg("side", ["Esquerdo", "Direito", "Não se aplica"], f.side)}</div>
                <div><div class="lbl-row"><span class="lbl">Posição</span></div>${seg("position", ["Dianteiro", "Traseiro", "Não se aplica"], f.position)}</div></div>
            </div></section></div>
      </div>
      <section class="panel"><div class="panel-h"><div><div class="panel-t">Compatibilidade</div><div class="panel-s">Linhas sugeridas pela IA precisam ser conferidas antes de salvar no Drive ou exportar.</div></div></div>
        <div class="row-between" style="margin-bottom:10px"><div class="muted" style="font-size:12px">${R.compat.length} veículo(s)${pending ? ` <span style="color:var(--amber);font-weight:500;margin-left:6px">${pending} para conferir</span>` : ""}${R.stage && R.stage.startsWith("Sugerindo") ? ' <span style="color:var(--orange);margin-left:6px">Sugerindo compatibilidade…</span>' : ""}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">${pending ? '<button class="btn ghost sm" data-confirm-all>Marcar todas como conferidas</button>' : ""}<button class="btn outline sm" data-add-row>${ic("plus", "sm")} Adicionar linha</button></div></div>
        <div class="tbl-wrap"><table class="compat"><thead><tr><th>Ano (início–fim)</th><th>Montadora</th><th>Modelo</th><th>Versão</th><th>Motorização</th><th>Origem</th><th></th></tr></thead><tbody>
          ${R.compat.length ? R.compat.map((r, k) => `<tr class="${r.src === "ia" && !r.ok ? "pend" : ""}">
            <td><div style="display:flex;align-items:center;gap:4px"><input class="cell y" value="${r.a}" aria-label="Ano inicial"><span class="muted">–</span><input class="cell y" value="${r.b}" aria-label="Ano final"></div></td>
            <td><input class="cell" value="${esc(r.mont)}" aria-label="Montadora"></td><td><input class="cell" value="${esc(r.mod)}" aria-label="Modelo"></td>
            <td><input class="cell" value="${esc(r.ver)}" aria-label="Versão"></td><td><input class="cell" value="${esc(r.mot)}" aria-label="Motorização"></td>
            <td>${r.src === "ia" ? `<div style="display:flex;align-items:center;gap:8px">${r.ok ? `<span class="b-check ok">${ic("ok", "sm")} Conferido</span>` : `<span class="b-check warn">${ic("warn", "sm")} Conferir</span>`}
                <label class="chk"><input type="checkbox" data-row="${k}" ${r.ok ? "checked" : ""}> Conferido</label></div>` : `<span class="muted" style="font-size:11px">${r.src === "extraido" ? "Extraído · " + esc(r.file) : "Manual"}</span>`}</td>
            <td style="text-align:right"><button class="btn ghost icon sm" data-del-row="${k}" aria-label="Remover linha" style="width:28px;height:28px">${ic("trash", "sm")}</button></td></tr>`).join("")
            : `<tr><td colspan="7" class="muted" style="padding:22px;text-align:center">Nenhum veículo ainda. Adicione manualmente ou aguarde a sugestão da IA.</td></tr>`}
        </tbody></table></div></section>
      <div class="actions-bar">
        <div class="copy-grp">${["Título", "Descrição", "Atributos", "Compatibilidade"].map((n) => `<button class="btn outline sm" data-copy="${n}">${ic("copy", "sm")} Copiar ${n}</button>`).join("")}</div>
        <div class="grow"></div>
        ${pending ? `<span class="blocked">${ic("warn", "sm")} Drive e Bling bloqueados até conferir ${pending} sugestão(ões) da IA</span>` : ""}
        <button class="btn outline" data-act="catalog">${ic("save")} Salvar no Catálogo</button>
        <button class="btn outline" data-act="drive" ${pending ? "disabled" : ""}>${ic("drive")} Salvar Ficha no Google Drive</button>
        <button class="btn" data-act="bling" ${pending ? "disabled" : ""}>${ic("boxes")} Exportar Rascunho para o Bling</button>
      </div></div>`;
  }

  /* ---------- Perguntas ---------- */
  const acct = (n) => `<span class="acct a${n}">[Loja ${n}]</span>`;
  function qHead(q) {
    const it = q.item ? itemById(q.item) : null;
    const ageCls = q.age > 12 * D.H ? "age-red" : q.age > D.H ? "age-amb" : "age-m";
    return `<div class="q-head"><div class="thumb">${part(it ? it.kind : "sensor")}</div>
      <div style="min-width:0;flex:1"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">${acct(q.acct)}<span class="${ageCls}">${rel(q.age)}</span></div>
        <div class="ell" style="margin-top:4px;font-weight:500">${esc(it ? it.title : q.title)}</div>
        <div style="margin-top:2px;display:flex;gap:12px;font-size:12px" class="muted"><span class="mono">${brl(q.price)}</span><a href="#" data-demo>Abrir anúncio ${ic("ext", "sm")}</a></div></div></div>`;
  }
  function questionsPage() {
    const f = S.qFilter;
    const pass = (q) => f === "Todas" || q.acct === (f === "Loja 1" ? 1 : 2);
    const pend = S.pending.filter(pass), ans = S.answered.filter(pass);
    const list = S.qTab === "pending" ? pend : ans;
    const body = !list.length ? `<div class="card grid-bg" style="border-style:dashed;padding:48px;text-align:center"><span style="color:var(--orange)">${ic("inbox")}</span>
        <p style="margin:12px 0 0;font-weight:500">${S.qTab === "pending" ? "Nenhuma pergunta pendente" : "Nenhuma pergunta respondida ainda"}</p>
        <p class="muted" style="margin:4px 0 0;font-size:13px">${S.qTab === "pending" ? "Tudo em dia. Novas perguntas aparecem aqui automaticamente." : "O histórico de respostas aparece aqui."}</p></div>`
      : S.qTab === "pending" ? list.map((q) => `<article class="q" data-q="${q.id}">${qHead(q)}
          <div class="quote">${esc(q.text)}</div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><span class="chip ${q.ficha ? "ok" : "no"}">${q.ficha ? "Ficha vinculada: " + esc(itemById(q.item).oem) : "Sem ficha no catálogo"}</span>
            <button class="btn ghost sm" data-demo>${ic("link", "sm")} ${q.ficha ? "Trocar ficha" : "Vincular ficha"}</button></div>
          ${q.note ? `<p class="inote" style="margin-top:12px">${ic("pen", "sm")}<span><span style="font-weight:500">Nota interna:</span> ${esc(q.note)}</span></p>` : ""}
          <div><textarea class="ta" rows="4" data-answer="${q.id}" ${q.busy ? "disabled" : ""} placeholder="${q.busy ? "Gerando sugestão…" : "Escreva a resposta ao comprador"}">${q.busy ? "" : esc(q.cur)}</textarea>
            <div class="counter"><span class="mono muted" data-count="${q.id}">${q.busy ? 0 : q.cur.length}/2000</span></div></div>
          <div class="btns-r"><button class="btn outline" data-regen="${q.id}" ${q.busy ? "disabled" : ""}>${ic("refresh", q.busy ? "spin" : "")} Gerar novamente</button>
            <button class="btn" data-sendq="${q.id}" ${q.busy ? "disabled" : ""}>${ic("send")} Aprovar e Enviar Resposta</button></div></article>`).join("")
      : list.map((q) => `<article class="q">${qHead(q)}<div class="quote" style="border-left:0">${esc(q.text)}</div>
          <div class="answered">${esc(q.answer)}</div><p class="muted" style="font-size:12px;margin-top:10px">Respondida ${esc(q.by)} · ${fmt(D.ago(q.age))}</p></article>`).join("");
    return `<div class="page stack" style="max-width:980px">
      <div class="head-row"><div><h1 class="h1">Perguntas</h1><p class="lead">Perguntas das duas lojas no Mercado Livre. A IA sugere a resposta; você revisa e envia.</p></div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="muted" style="font-size:12px">Última sincronização: ${fmt(D.ago(12 * D.M))}</span>
          <button class="btn outline" data-sync>${ic("refresh")} Sincronizar</button></div></div>
      <div class="row-between"><div class="tabs" role="tablist"><button class="${S.qTab === "pending" ? "on" : ""}" data-tab="pending">Pendentes${S.pending.length ? ` (${S.pending.length})` : ""}</button><button class="${S.qTab === "answered" ? "on" : ""}" data-tab="answered">Respondidas</button></div>
        ${seg("qfilter", ["Todas", "Loja 1", "Loja 2"], f)}</div>
      <div class="stack-s">${body}</div></div>`;
  }

  /* ---------- Assistente ---------- */
  function alertsHtml() {
    return D.alerts.filter((a) => !S.dismissed.includes(a.id)).map((a) => `<div class="alert ${a.level}"><div class="alert-row">${ic(a.level === "info" ? "info" : "warn")}<span class="t">${esc(a.title)}</span>
        ${a.link ? `<a href="${a.link}" style="font-weight:500">Abrir</a>` : ""}
        ${a.items ? `<button class="linkbtn" data-expand="${a.id}">${S["open_" + a.id] ? "Ocultar" : "Ver lista"} ${ic("chev", "sm")}</button>` : ""}
        <button class="linkbtn" data-dismiss="${a.id}" aria-label="Dispensar">${ic("x")}</button></div>
      ${a.items && S["open_" + a.id] ? `<ul>${a.items.map((it) => `<li><span class="mono" style="font-size:12px">${esc(it.code)}</span><span class="ell" style="flex:1;min-width:0">${esc(it.title)}</span>${acct(it.acct)}<a href="#" data-demo style="font-size:12px;font-weight:500">Abrir anúncio ${ic("ext", "sm")}</a></li>`).join("")}</ul>` : ""}</div>`).join("");
  }
  function chatHtml() {
    if (!S.chat.length) {
      return `<div class="stack-s"><div><h2 style="font-size:17px">Copiloto de Operações</h2><p class="muted" style="margin:4px 0 0;max-width:560px">Consulto o catálogo, o estoque do Bling, os anúncios e as perguntas do Mercado Livre e o Manual da Operação. Só leio dados: nada é alterado ou enviado por aqui.</p></div>
        <div><div class="qp-h">${ic("compass", "sm")} Modo Auxiliar do Operador</div><div class="qps">${Object.keys(D.answers).map((p) => `<button class="qp" data-ask="${esc(p)}">${esc(p)}</button>`).join("")}</div></div></div>`;
    }
    return S.chat.map((m) => m.role === "u" ? `<div class="msg-u">${esc(m.text)}</div>` : `<div class="msg-a">${m.html}${m.typing ? '<span class="caret"></span>' : ""}</div>`).join("");
  }
  function assistantPage() {
    return `<div class="page stack-s">
      <div class="head-row"><div><h1 class="h1">Assistente</h1><p class="lead">Copiloto de Operações do painel. Responde com base nos dados espelhados e no Manual da Operação, sem alterar nada.</p></div>
        <a class="manual-link" href="#/configuracoes">${ic("book")}<span style="font-weight:500">Manual da Operação</span><span class="muted" style="font-size:12px">atualizado ${fmt(D.ago(3 * 24 * D.H))}</span></a></div>
      <div class="row-between"><div class="sources">
          <span><i class="dot" style="background:#10b981"></i><strong style="color:var(--fg);font-weight:500">Bling:</strong> há 12 min</span>
          <span><i class="dot" style="background:#10b981"></i><strong style="color:var(--fg);font-weight:500">ML Loja 1:</strong> há 12 min</span>
          <span><i class="dot" style="background:#10b981"></i><strong style="color:var(--fg);font-weight:500">ML Loja 2:</strong> há 12 min</span>
          <span><i class="dot" style="background:#f59e0b"></i><strong style="color:var(--fg);font-weight:500">Catálogo:</strong> 5 fichas</span></div>
        <div style="display:flex;gap:8px"><button class="btn ghost sm" data-demo-soft>Recalcular alertas</button><button class="btn outline sm" data-demo-soft>${ic("refresh", "sm")} Atualizar dados</button></div></div>
      <div class="stack-s" id="alerts">${alertsHtml()}</div>
      <div class="card chat"><aside class="convs"><button class="btn outline sm new" data-newconv>${ic("plus", "sm")} Nova conversa</button>
          ${D.conversations.map((c) => `<div class="conv ${S.conv === c.id ? "on" : ""}" data-conv="${c.id}"><div class="t">${esc(c.title)}</div><div class="d">${fmt(c.when)}</div></div>`).join("")}</aside>
        <section class="chat-main"><div class="thread" id="thread">${chatHtml()}</div>
          <form class="composer" id="composer"><input class="inp" id="ask" placeholder="Pergunte sobre estoque, anúncios, perguntas ou o Manual…" aria-label="Pergunta ao copiloto"><button class="btn" type="submit">${ic("send")}</button></form></section></div></div>`;
  }
  function ask(text) {
    if (S.chat.some((m) => m.typing)) return;
    const parts = D.answers[text] || ["<p>Nesta demonstração, o copiloto responde só às perguntas de exemplo acima. No sistema real, ele consulta o catálogo, o estoque do Bling, os anúncios e as perguntas espelhadas e o Manual da Operação, sempre só para leitura.</p>"];
    S.chat.push({ role: "u", text });
    const msg = { role: "a", html: "", typing: true };
    S.chat.push(msg);
    renderThread();
    let i = 0;
    const tick = () => {
      if (!S.chat.includes(msg)) return;
      if (i < parts.length) { msg.html += parts[i]; i += 1; renderThread(); setTimeout(tick, 520); }
      else { msg.typing = false; renderThread(); }
    };
    setTimeout(tick, 600);
  }
  function renderThread() { const t = $("#thread"); if (t) { t.innerHTML = chatHtml(); t.scrollTop = t.scrollHeight; } }

  /* ---------- Configurações ---------- */
  function intCard(icon, title, tag, rows, status) {
    return `<section class="card int"><div class="int-h"><div class="int-id"><div class="int-ic">${ic(icon)}</div><div style="min-width:0"><h3 class="ell">${esc(title)}</h3><span class="tg">${esc(tag)}</span></div></div>
        <span class="status ${status === "ok" ? "ok" : "re"}"><i class="dot"></i>${status === "ok" ? "Conectado" : "Reconectar"}</span></div>
      <div class="info">${rows.map(([k, v]) => `<div><span class="k">${k}</span><span class="v">${v}</span></div>`).join("")}</div>
      <div class="int-act"><button class="btn outline sm" data-demo>${ic("refresh", "sm")} Reconectar</button><button class="btn ghost sm" data-demo>Desconectar</button></div></section>`;
  }
  function settingsPage() {
    const exp = (h) => `${fmt(new Date(Date.now() + h * D.H).toISOString())} <span class="muted" style="font-size:12px">(em ${h} h)</span>`;
    return `<div class="page stack">
      <div class="head-row"><div><h1 class="h1">Configurações</h1><p class="lead">Conecte as contas que alimentam o catálogo, o estoque e as perguntas. Os tokens ficam criptografados e são renovados automaticamente.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-demo-soft>Reiniciar Guia de Boas-Vindas</button><button class="btn outline" data-demo-soft>${ic("refresh")} Atualizar</button></div></div>
      <div class="int-grid">
        ${intCard("drive", "Google Drive", "Login + catálogo de fotos", [["Conta conectada", "conta do lojista (fictícia)"], ["Pasta raiz", "Catálogo"], ["Acesso", "só arquivos escolhidos"], ["Última renovação", fmt(D.ago(40 * D.M))]], "ok")}
        ${intCard("boxes", "Bling ERP v3", "Produtos e estoque", [["Empresa", "Loja Exemplo Autopeças"], ["Token expira", exp(5)], ["Última renovação", fmt(D.ago(55 * D.M))]], "ok")}
        ${intCard("store", "Mercado Livre · Loja 1", "[Loja 1]", [["Loja (apelido)", "LOJAEXEMPLO1"], ["Token expira", exp(4)], ["Última renovação", fmt(D.ago(2 * D.H))]], "ok")}
        ${intCard("store", "Mercado Livre · Loja 2", "[Loja 2]", [["Loja (apelido)", "LOJAEXEMPLO2"], ["Token expira", exp(3)], ["Última renovação", fmt(D.ago(3 * D.H))]], "ok")}
      </div>
      <section class="card" style="padding:22px"><div class="int-id"><div class="int-ic">${ic("book")}</div><div><h3 style="font-size:16px;font-weight:700">Manual da Operação</h3><span class="muted" style="font-size:12px">O copiloto e os rascunhos de resposta seguem este texto.</span></div></div>
        <textarea class="ta mono" rows="7" style="margin-top:16px;font-size:12.5px">## Compatibilidade
- Só confirmar versão marcada como "Conferido" na ficha.
- Versão fora da tabela: pedir o chassi antes de confirmar.

## Envio
- Postagem em até 1 dia útil após o pagamento.
- Lataria: embalagem reforçada; peso e medidas conferidos antes de anunciar.</textarea>
        <div style="margin-top:10px;display:flex;justify-content:flex-end"><button class="btn" data-act="manual">${ic("save")} Salvar Manual</button></div></section>
      <section class="card" style="padding:22px"><div class="int-id"><div class="int-ic">${ic("users")}</div><div><h3 style="font-size:16px;font-weight:700">Usuários</h3><span class="muted" style="font-size:12px">Quem pode entrar no painel e o que cada papel pode fazer.</span></div></div>
        <div class="info"><div><span class="k">Administrador</span><span class="v">responde, exporta e grava no Drive</span></div><div><span class="k">Operador</span><span class="v">responde e exporta, sempre com aprovação a cada envio</span></div></div></section>
    </div>`;
  }

  /* ---------- roteamento e renderização ---------- */
  const ROUTES = { catalogo: ["Catálogo", catalogPage], perguntas: ["Perguntas", questionsPage], assistente: ["Assistente", assistantPage], configuracoes: ["Configurações", settingsPage] };
  const route = () => { const r = (location.hash || "").replace(/^#\/?/, ""); return ROUTES[r] ? r : "catalogo"; };
  function render() {
    const r = route();
    $("#content").innerHTML = ROUTES[r][1]();
    $("#crumb-t").textContent = ROUTES[r][0];
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.dataset.r === r));
    $("#badge").textContent = S.pending.length;
    $("#badge").style.display = S.pending.length ? "" : "none";
    if (r === "assistente") { const t = $("#thread"); if (t) t.scrollTop = t.scrollHeight; }
  }
  window.addEventListener("hashchange", () => { window.scrollTo(0, 0); render(); });

  document.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "search") {
      const q = $("#q").value.trim();
      if (q.length < 2) return;
      const words = q.toLowerCase().split(/\s+/);
      const local = D.items.filter((i) => words.some((w) => w.length > 1 && (i.oem.toLowerCase().includes(w) || i.title.toLowerCase().includes(w))));
      S.results = { q, local: local.length ? local : [D.items[0]] };
      render();
    } else if (e.target.id === "composer") {
      const v = $("#ask").value.trim();
      if (v) { $("#ask").value = ""; ask(v); }
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "filter") $("#saved").innerHTML = savedList(t.value);
    if (t.dataset.f && S.review) {
      S.review.f[t.dataset.f] = t.value;
      if (t.dataset.f === "title") { const c = t.previousElementSibling.lastElementChild; c.textContent = `${t.value.length}/60`; c.style.color = t.value.length > 60 ? "var(--red)" : "var(--muted-fg)"; t.classList.toggle("bad", t.value.length > 60); }
    }
    if (t.dataset.answer) { const q = S.pending.find((x) => x.id === t.dataset.answer); q.cur = t.value; $(`[data-count="${q.id}"]`).textContent = `${t.value.length}/2000`; }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.row !== undefined && S.review) { S.review.compat[+t.dataset.row].ok = t.checked; render(); }
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, a, li[data-open-item], .conv");
    if (!el) return;
    const d = el.dataset;
    if (el.id === "theme") return setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    if (el.id === "copilot") { location.hash = "#/assistente"; return; }
    if (d.demo !== undefined) { e.preventDefault(); return toast("Demonstração", DEMO_MSG); }
    if (d.demoSoft !== undefined) return toast("Demonstração", "No sistema real, os dados seriam atualizados a partir das contas conectadas.");
    if (d.openItem) return openReview("item", d.openItem);
    if (d.openFolder) return openReview("folder", d.openFolder);
    if (d.ai !== undefined) return openReview("ai", null);
    if (d.back !== undefined) { S.review = null; return render(); }
    if (d.reanalyze !== undefined) { const R = S.review; R.done = []; R.compat = []; R.f.title = ""; R.f.description = ""; render(); return runAi(); }
    if (d.seg) {
      if (d.seg === "qfilter") { S.qFilter = d.v; return render(); }
      if (S.review) { S.review.f[d.seg] = S.review.f[d.seg] === d.v ? null : d.v; return render(); }
    }
    if (d.confirmAll !== undefined) { S.review.compat.forEach((r) => { r.ok = true; }); return render(); }
    if (d.addRow !== undefined) { S.review.compat.push({ a: "", b: "", mont: "", mod: "", ver: "", mot: "", src: "manual" }); return render(); }
    if (d.delRow !== undefined) { S.review.compat.splice(+d.delRow, 1); return render(); }
    if (d.copy) return toast(`${d.copy} copiado`, "Pronto para colar no anúncio do Mercado Livre. (Na demonstração, nada vai para a área de transferência.)");
    if (d.act) {
      const pend = S.review && S.review.compat.some((r) => r.src === "ia" && !r.ok);
      if (pend && d.act !== "catalog") return toast("Confira a compatibilidade", "Drive e Bling ficam bloqueados enquanto houver sugestão da IA sem conferência.");
      const what = { catalog: "Ficha salva no catálogo", drive: "Ficha salva no Google Drive", bling: "Rascunho exportado ao Bling", manual: "Manual salvo" }[d.act];
      return toast(`${what} (simulado)`, DEMO_MSG);
    }
    if (d.tab) { S.qTab = d.tab; return render(); }
    if (d.sync !== undefined) return toast("Sincronizado (simulado)", "4 perguntas pendentes nas duas lojas. Dados fictícios.");
    if (d.regen) {
      const q = S.pending.find((x) => x.id === d.regen);
      q.busy = true; render();
      setTimeout(() => { q.busy = false; const t = q.alt; q.alt = q.draft; q.draft = t; q.cur = t; render(); toast("Nova sugestão gerada", "Rascunho de exemplo: na demonstração não há chamada à IA."); }, 1100);
      return;
    }
    if (d.sendq) {
      const q = S.pending.find((x) => x.id === d.sendq);
      if (!q.cur.trim()) return toast("Escreva a resposta antes de enviar.", "");
      S.pending = S.pending.filter((x) => x.id !== q.id);
      S.answered.unshift({ id: q.id, acct: q.acct, item: q.item, title: q.title, age: 0, price: q.price, text: q.text, answer: q.cur, by: "pelo painel, aprovada por você" });
      render();
      return toast("Resposta aprovada (simulado)", "No sistema real, só agora ela iria ao Mercado Livre. Nesta demonstração, nada foi enviado.");
    }
    if (d.expand) { S["open_" + d.expand] = !S["open_" + d.expand]; $("#alerts").innerHTML = alertsHtml(); return; }
    if (d.dismiss) { S.dismissed.push(d.dismiss); $("#alerts").innerHTML = alertsHtml(); return; }
    if (d.ask) return ask(d.ask);
    if (d.newconv !== undefined) { S.chat = []; S.conv = null; return render(); }
    if (d.conv) {
      S.conv = d.conv;
      const c = D.conversations.find((x) => x.id === d.conv);
      const html = (D.answers[c.title] || ["<p>Conversa de exemplo. Os dados desta demonstração são fictícios.</p>"]).join("");
      S.chat = [{ role: "u", text: c.title }, { role: "a", html }];
      return render();
    }
  });

  /* início */
  let t = "light";
  try { t = localStorage.getItem("demo-painel-tema") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch (e) { /* padrão claro */ }
  setTheme(t);
  render();

  // Vitrine: a roda do mouse passa as telas quando a página não tem mais o que rolar
  (function(){ const ordem=Object.keys(ROUTES); let t=0;
    window.addEventListener("wheel",(e)=>{ const now=Date.now(); if(now-t<700) return;
      const el=document.scrollingElement; const fim=el.scrollTop+innerHeight>=el.scrollHeight-2; const ini=el.scrollTop<=0;
      const i=ordem.indexOf(route());
      if(e.deltaY>8&&fim&&i<ordem.length-1){t=now;location.hash="#/"+ordem[i+1];}
      else if(e.deltaY<-8&&ini&&i>0){t=now;location.hash="#/"+ordem[i-1];}
    },{passive:true}); })();
})();
