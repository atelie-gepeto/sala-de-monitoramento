/* Boa da Floresta · demonstração estática (vitrine). Sem rede, sem IA, sem dados pessoais.
   Telas replicadas do app (ramo t1): início, explorar, ficha, identificar, SOS.
   O resultado da identificação é um EXEMPLO fixo; nenhuma foto é enviada a lugar nenhum. */
(function () {
  "use strict";
  var E = window.ESPECIES || [];
  var tela = document.getElementById("tela");
  var toastEl = document.getElementById("toast");
  var pilha = [];
  var estado = { filtro: "todas", busca: "", amostra: null, local: false, obs: "", etapa: 0 };

  /* ---------- ícones (SVG em linha, traço) ---------- */
  var P = {
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15zM5 19l7-7"/>',
    sos: '<path d="M12 3l2.6 2.2 3.4-.4.6 3.4 3 1.6-1.4 3.2 1.4 3.2-3 1.6-.6 3.4-3.4-.4L12 21l-2.6-2.2-3.4.4-.6-3.4-3-1.6 1.4-3.2L2.4 9.8l3-1.6.6-3.4 3.4.4z"/><path d="M12 8v5M12 16v.5"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 10h.1a2 2 0 0 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"/>',
    camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    book: '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
    note: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    medal: '<circle cx="12" cy="15" r="5"/><path d="M8 3l3 7M16 3l-3 7"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    minus: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
    skull: '<path d="M5 11a7 7 0 1 1 14 0c0 2-1 3-2 4v3H7v-3c-1-1-2-2-2-4z"/><circle cx="9.5" cy="11" r="1.4"/><circle cx="14.5" cy="11" r="1.4"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    mush: '<path d="M3 12a9 7 0 0 1 18 0z"/><path d="M9.5 12v6a2.5 2.5 0 0 0 5 0v-6"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-6-6-9 9"/>'
  };
  function ic(n, s, cor) {
    return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="' + (cor || "currentColor") +
      '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || "") + "</svg>";
  }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }
  function porId(id) { for (var i = 0; i < E.length; i++) if (E[i].id === id) return E[i]; return null; }

  /* ---------- regras de selo (mesmas do app: safety.ts) ---------- */
  function selo(s, sm) {
    if (s.tipo === "fungo") return "";
    var k = s.ed === "toxic" ? "toxic" : "caution";
    var rot = k === "toxic" ? "Tóxica" : "Cautela";
    var i = k === "toxic" ? "skull" : "warn";
    return '<span class="badge ' + k + (sm ? " sm" : "") + '">' + ic(i, sm ? 13 : 16) + esc(rot) + "</span>";
  }
  function arte(s, cls) {
    if (s.img) return '<div class="' + cls + '" style="background-image:url(' + s.img + ')" role="img" aria-label="Foto: ' + esc(s.nome) + '"></div>';
    return '<div class="' + cls + '">' + ic(s.tipo === "fungo" ? "mush" : "leaf", 40, s.tipo === "fungo" ? "var(--accent)" : "var(--primary)") + "</div>";
  }
  function credito(s) { return s.cred ? String(s.cred).replace(/\s*\n\s*/g, "; ") : ""; }

  /* ---------- navegação ---------- */
  function ir(nome, arg) { pilha.push({ n: nome, a: arg }); render(); tela.scrollTop = 0; }
  function voltar() { if (pilha.length > 1) pilha.pop(); render(); tela.scrollTop = 0; }
  function topo(titulo) {
    return '<header class="topo"><button class="voltar press" data-acao="voltar" aria-label="Voltar">' + ic("back", 20) +
      "</button><h1>" + esc(titulo) + "</h1></header>";
  }

  /* ---------- telas ---------- */
  function inicio() {
    var capa = porId("e00");
    var destaques = ["e00", "e10", "e03", "e02", "e12", "e16"].map(porId).filter(Boolean);
    var h = '<section class="hero" style="background-image:url(' + (capa && capa.img ? capa.img : "") + ')">' +
      '<div class="hero-top"><span class="marca">' + ic("leaf", 14, "#FAF6EC") + "</span>" +
      '<button class="redondo sos press" data-ir="sos" aria-label="SOS intoxicação">' + ic("sos", 20, "#FAF6EC") + "</button>" +
      '<button class="redondo press" data-acao="tema" aria-label="Alternar tema">' + ic(document.documentElement.dataset.tema === "escuro" ? "sun" : "moon", 20, "#FAF6EC") + "</button>" +
      '<button class="redondo press" data-demo="Ajustes ficam desativados na demonstração." aria-label="Ajustes">' + ic("gear", 20, "#FAF6EC") + "</button></div>" +
      '<h1 class="brand">Bôa da<br>Floresta</h1><p class="tag">PANCs e cogumelos da Mata Atlântica</p>' +
      '<p class="lede">Um guia de bolso para <i>reconhecer, nomear e respeitar</i> os alimentos que a Mata Atlântica oferece nos seus caminhos.</p></section>';
    h += '<div class="pad">' +
      '<button class="cta press" data-ir="identificar"><span class="ic">' + ic("camera", 28, "var(--primary)") + '</span><span style="flex:1"><h2>Identificar</h2><p>Pise no mato com a gente</p></span>' + ic("arrow", 22) + "</button>" +
      '<div class="linha"><button class="mini press" style="background:var(--accent-bg)" data-demo="Na demonstração não há identificações salvas.">' + ic("note", 24, "var(--accent)") + "<b>Minhas<br>identificações</b><small>Sua caminhada</small></button>" +
      '<button class="mini press" style="background:var(--secondary)" data-demo="Favoritos ficam no aparelho; desativados na demonstração.">' + ic("star", 24, "var(--primary)") + "<b>Meus<br>favoritos</b><small>Seu herbário</small></button></div>" +
      '<button class="conq press" data-demo="Conquistas desativadas na demonstração.">' + ic("medal", 26, "#A57F1B") + '<span style="flex:1"><b>Suas conquistas</b><small>Emblemas, dias seguidos e sua coleção</small></span>' + ic("chev", 18, "#A57F1B") + "</button>" +
      '<div class="sec"><span class="dot"></span><h3>Do banco de espécies</h3><button class="vertudo" data-ir="explorar">ver tudo →</button></div>' +
      '<div class="carrossel">' + destaques.map(function (s) {
        return '<button class="feat press" data-ficha="' + s.id + '">' + arte(s, "art") + '<span class="tx"><b>' + esc(s.nome) + "</b><i>" + esc(s.sci) + '</i><span style="margin-top:6px">' + selo(s, true) + "</span></span></button>";
      }).join("") + "</div>" +
      '<button class="explore press" data-ir="explorar">' + ic("book", 26, "var(--primary)") + '<span style="flex:1"><b>Explorar o banco de espécies</b><small>' + E.length + " espécies nesta demonstração · busca por nome</small></span>" + ic("chev", 20, "var(--t2)") + "</button>" +
      '<div class="disc">' + ic("warn", 18, "var(--warn)") + "<span>Identificação por IA serve de apoio. Nunca consuma sem confirmar com um especialista.</span></div>" +
      "</div>";
    return h;
  }

  function explorar() {
    var b = estado.busca.trim().toLowerCase();
    var lista = E.filter(function (s) {
      if (estado.filtro === "planta" && s.tipo !== "planta") return false;
      if (estado.filtro === "fungo" && s.tipo !== "fungo") return false;
            if (b && (s.nome + " " + s.sci).toLowerCase().indexOf(b) < 0) return false;
      return true;
    });
    var chips = [["todas", "Todas"], ["planta", "Plantas"], ["fungo", "Fungos"]].map(function (c) {
      return '<button class="chip' + (estado.filtro === c[0] ? " on" : "") + '" data-filtro="' + c[0] + '">' + c[1] + "</button>";
    }).join("");
    return topo("Banco de espécies") + '<div class="pad">' +
      '<label class="busca">' + ic("search", 18, "var(--t2)") + '<input id="busca" type="search" placeholder="Nome popular ou científico…" value="' + esc(estado.busca) + '" aria-label="Buscar espécie"></label>' +
      '<div class="chips">' + chips + "</div>" +
      '<p class="cont">' + lista.length + " de " + E.length + " espécies (recorte do catálogo do app para a demonstração)</p>" +
      '<div class="lista">' + (lista.length ? lista.map(function (s) {
        return '<button class="item press" data-ficha="' + s.id + '">' + arte(s, "th") + '<span class="tx"><b>' + esc(s.nome) + "</b><i>" + esc(s.sci) + "</i>" + selo(s, true) + "</span>" + ic("chev", 18, "var(--t3)") + "</button>";
      }).join("") : '<p class="vazio">Nada encontrado com esse nome.</p>') + "</div></div>";
  }

  var ORDEM = ["nome_aceito", "ocorrencia_sul_mata_atlantica"];
  function painel(s, compacto) {
    var c = s.c || {};
    var h = "";
    if (c.regiao && c.regiao !== "sul_mata_atlantica") {
      h += '<div class="box warn">' + ic("pin", 20, "var(--warn)") + '<div><div class="bt">' + (c.catalogo_campo ? "Ocorrência na região não confirmada" : "Fora da região do catálogo de campo") + "</div>" + (c.regiao_nota ? '<div class="bs">' + esc(c.regiao_nota) + "</div>" : "") + "</div></div>";
    }
    if (c.psico) {
      h += '<div class="box accent">' + ic("eye", 20, "var(--accent)") + '<div><div class="bt">' + esc(c.psico.rotulo || "Alerta de efeito psicoativo") + '</div><div class="bs">' + esc(c.psico.aviso || "") + "</div></div></div>";
    }
    if ((c.alertas || []).length) {
      h += '<h3 class="h">Alertas</h3>';
      c.alertas.forEach(function (a) {
        h += '<div class="alerta ' + (a.gr === "confirmado" ? "confirmado" : "outro") + '"><span class="grau">' + esc(String(a.g || "Alerta").toUpperCase()) + "</span><span>" + esc(a.t) + "</span>" + (a.f ? '<span class="fonte">Fonte: ' + esc(a.f) + "</span>" : "") + "</div>";
      });
    }
    if (compacto) return h;
    var fatos = (c.fatos || []).slice().sort(function (a, b) {
      var ia = ORDEM.indexOf(a.campo), ib = ORDEM.indexOf(b.campo);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    if (fatos.length) {
      h += '<h3 class="h">Sobre a espécie</h3>';
      var ult = "";
      fatos.forEach(function (f) {
        if (f.r !== ult) { h += '<div class="rot">' + esc(String(f.r || "").toUpperCase()) + "</div>"; ult = f.r; }
        h += '<div class="fato"><span>' + esc(f.t) + "</span>" + ((f.fs || []).length ? '<span class="fonte">Fontes: ' + f.fs.map(esc).join("; ") + "</span>" : "") + "</div>";
      });
    }
    if ((c.ev || []).length) {
      h += '<details class="ev"><summary><span>Em verificação (' + c.ev.length + ")</span><span>" + ic("down", 18) + "</span></summary>" +
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px"><p class="bs">' + esc(c.regra_ev || "") + "</p>" +
        c.ev.map(function (e) { return '<div class="fato"><span style="color:var(--t2)">' + esc(e.t) + "</span>" + ((e.fs || []).length ? '<span class="fonte">Fontes: ' + e.fs.map(esc).join("; ") + "</span>" : "") + "</div>"; }).join("") +
        "</div></details>";
    }
    return h;
  }

  function ficha(id) {
    var s = porId(id); if (!s) return explorar();
    var h = topo(s.nome);
    h += s.img ? '<div class="capa" style="background-image:url(' + s.img + ')" role="img" aria-label="Foto: ' + esc(s.nome) + '">' + (s.cred ? '<span class="credito">' + esc(credito(s)) + "</span>" : "") + "</div>"
      : '<div class="capa">' + ic(s.tipo === "fungo" ? "mush" : "leaf", 64, "var(--primary)") + '<span class="credito">Sem foto com licença conferida</span></div>';
    h += '<div class="pad"><div><h2 class="nome">' + esc(s.nome) + '</h2><p class="sci">' + esc(s.sci) + "</p></div>" + selo(s);
    if (s.tipo !== "fungo") h += '<button class="sosbtn press" data-ir="sos">' + ic("sos", 18) + '<span style="flex:1">Em caso de mal-estar · SOS intoxicação</span>' + ic("arrow", 18) + "</button>";
    h += painel(s, false) + "</div>";
    return h;
  }

  /* Identificação simulada: 3 etapas, resultado de exemplo fixo (Beldroega). */
  function identificar() {
    var h = topo("Identificar") + '<div class="pad">';
    if (estado.etapa === 0) {
      h += '<div><p class="eyebrow">NOVA IDENTIFICAÇÃO</p><h2 class="titulo">O que você encontrou?</h2></div>' +
        '<p class="rotulo-demo">Demonstração: nenhuma foto é enviada e nenhuma IA é chamada. O fluxo usa uma foto de exemplo.</p>';
      var a = estado.amostra ? porId(estado.amostra) : null;
      h += a ? '<div class="capa" style="height:200px;border-radius:22px;background-image:url(' + a.img + ')" role="img" aria-label="Foto de exemplo escolhida"></div>'
        : '<div class="foto-area">' + ic("image", 40, "var(--t3)") + '<p style="margin-top:8px"><b>Fotografe folha, caule, flor ou fruto</b><br><small>Na demonstração, use a foto de exemplo.</small></p></div>';
      if (!a) h += '<button class="btn pri press" data-amostra="e03">' + ic("image", 20) + "Usar a foto de exemplo</button>";
      h += '<div class="linha"><button class="btn sec press" data-demo="Câmera desativada na demonstração.">' + ic("camera", 20) + 'Câmera</button><button class="btn sec press" data-demo="Galeria desativada na demonstração.">' + ic("image", 20) + "Galeria</button></div>";
      h += '<label class="bs" for="obs">Conte o que viu (opcional)</label><input id="obs" class="campo" placeholder="Ex: borda de mata úmida, em tronco caído…" value="' + esc(estado.obs) + '">';
      h += '<button class="loc press' + (estado.local ? " on" : "") + '" data-acao="local">' + ic("pin", 22, "var(--primary)") + '<span><b style="display:block;font-size:14px">Marcar onde eu achei</b><small class="bs">' +
        (estado.local ? "Localização simulada (~100 m), não sai do aparelho" : "Opcional — ajuda a lembrar depois") + '</small></span><span class="sw"></span></button>';
      if (estado.local) h += '<div class="mapa" aria-label="Mapa simulado">' + mapa() + "</div>";
      h += '<button class="btn pri press" data-acao="comecar"' + (estado.amostra ? "" : " disabled") + ">Começar identificação</button>";
    } else if (estado.etapa === 1) {
      h += '<div><p class="eyebrow">AFUNILANDO</p><h2 class="titulo">Vamos afunilando</h2></div><p class="rotulo-demo">Resultado de exemplo · demonstração</p>' +
        '<div class="obs">Planta rasteira, caules avermelhados e folhas pequenas e carnudas. Preciso de mais um dado.</div>' +
        '<p class="eyebrow">CANDIDATAS ATUAIS</p><div class="cands"><span class="cand">Beldroega <b>71%</b></span><span class="cand">Major-gomes <b>14%</b></span></div>' +
        '<h3 class="titulo" style="font-size:21px">Onde a planta estava?</h3>' +
        ["Quintal ou horta", "Borda de mata úmida", "Não sei dizer"].map(function (o) { return '<button class="opt press" data-acao="responder">' + esc(o) + "</button>"; }).join("");
    } else if (estado.etapa === 2) {
      h += '<div class="pensando"><span class="spin"></span>Comparando com o catálogo…</div>';
    } else {
      var s = porId("e03");
      h += '<div><p class="eyebrow">RESULTADO</p><h2 class="titulo">Identificação</h2></div><p class="rotulo-demo">Resultado de exemplo · demonstração. Nenhuma IA foi chamada.</p>' +
        selo(s) + '<div><h2 class="nome">' + esc(s.nome) + '</h2><p class="sci">' + esc(s.sci) + "</p></div>" +
        '<div class="medidor"><span class="bs" style="margin:0">Confiança de exemplo: <b>média (64%)</b></span><div class="barra"><span style="width:64%"></span></div></div>' +
        '<div class="box warn">' + ic("warn", 18, "var(--warn)") + '<span class="bs" style="margin:0;color:var(--t1)">A identificação é sua. O app é um copiloto: confirme com quem conhece antes de colher.</span></div>' +
        painel(s, true) +
        '<button class="sosbtn press" data-ir="sos">' + ic("sos", 18) + '<span style="flex:1">Em caso de mal-estar · SOS intoxicação</span>' + ic("arrow", 18) + "</button>" +
        '<button class="btn pri press" data-ficha="e03">Ver ficha completa</button>' +
        '<button class="btn sec press" data-acao="nova">Nova identificação</button>';
    }
    return h + "</div>";
  }
  function mapa() {
    return '<svg viewBox="0 0 360 120" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa ilustrativo, sem dados reais">' +
      '<rect width="360" height="120" fill="var(--secondary)"/>' +
      '<path d="M0 80 C60 60 110 100 170 78 S280 40 360 62" stroke="var(--border-strong)" stroke-width="10" fill="none"/>' +
      '<path d="M40 0 C70 40 60 80 90 120" stroke="#9cc4d8" stroke-width="6" fill="none" opacity=".8"/>' +
      '<circle cx="210" cy="58" r="26" fill="var(--primary)" opacity=".15"/><circle cx="210" cy="58" r="7" fill="var(--primary)" stroke="#fff" stroke-width="3"/>' +
      '<text x="12" y="112" font-size="10" fill="var(--t2)" font-family="Manrope">mapa ilustrativo · sem localização real</text></svg>';
  }

  function sos() {
    return '<div class="sos-tela"><header class="topo" style="background:#7B1D1D;border-color:rgba(255,255,255,.15);color:#FAF6EC">' +
      '<button class="voltar press" style="background:rgba(255,255,255,.14)" data-acao="voltar" aria-label="Fechar">' + ic("close", 20, "#FAF6EC") + '</button><h1 style="font-size:13px;letter-spacing:.18em;font-family:Manrope">EMERGÊNCIA · BRASIL</h1></header>' +
      '<div class="pad">' + ic("sos", 42, "#FAF6EC") + '<h2 class="titulo" style="font-size:28px">Se houve contato<br>ou ingestão suspeita</h2>' +
      '<p>Ligue agora para o <b>Centro de Informações Toxicológicas</b>. É gratuito, 24h, em todo o Brasil.</p>' +
      '<button class="ligar press" data-demo="Ligação desativada na demonstração.">' + ic("phone", 24, "#7B1D1D") + '<span style="flex:1">0800 722 6001<br><small style="font-weight:500">CIATox · gratuito · 24 horas</small></span>' + ic("arrow", 22, "#7B1D1D") + "</button>" +
      '<div class="card-sos"><b class="serif" style="font-size:18px">Enquanto a ajuda chega</b>' +
      [["NÃO induza vômito", "Pode causar queimadura química e aspiração para o pulmão."],
       ["NÃO dê leite, sal ou água", "Sem orientação médica isso pode piorar a absorção de algumas toxinas."],
       ["Guarde a planta ou cogumelo", "Um galho, uma folha, o que sobrou: leve com você ao pronto-socorro."],
       ["Tire fotos", "De diferentes ângulos, com o ambiente ao redor."]].map(function (p, i) {
        return '<div class="passo"><b>' + (i + 1) + ". " + p[0] + "</b><small>" + p[1] + "</small></div>";
      }).join("") + '</div><p style="font-size:13px;opacity:.9">Sintomas graves: <b>SAMU 192</b> · gratuito.</p></div></div>';
  }

  var TELAS = { inicio: inicio, explorar: explorar, ficha: ficha, identificar: identificar, sos: sos };
  function render() {
    var t = pilha[pilha.length - 1] || { n: "inicio" };
    tela.innerHTML = (TELAS[t.n] || inicio)(t.a);
    var inp = document.getElementById("busca");
    if (inp) inp.addEventListener("input", function () {
      estado.busca = inp.value; var pos = inp.selectionStart; render();
      var n = document.getElementById("busca"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {}
    });
    var obs = document.getElementById("obs");
    if (obs) obs.addEventListener("input", function () { estado.obs = obs.value; });
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("button"); if (!el || el.disabled) return;
    var d = el.dataset;
    if (d.ir) { if (d.ir === "identificar") estado.etapa = 0; ir(d.ir); return; }
    if (d.ficha) { ir("ficha", d.ficha); return; }
    if (d.demo) { toast(d.demo); return; }
    if (d.filtro) { estado.filtro = d.filtro; render(); return; }
    if (d.amostra) { estado.amostra = d.amostra; render(); return; }
    switch (d.acao) {
      case "voltar": voltar(); break;
      case "tema":
        var r = document.documentElement; r.dataset.tema = r.dataset.tema === "escuro" ? "" : "escuro"; render(); break;
      case "local": estado.local = !estado.local; render(); break;
      case "comecar": estado.etapa = 1; render(); tela.scrollTop = 0; break;
      case "responder":
        estado.etapa = 2; render(); tela.scrollTop = 0;
        setTimeout(function () { estado.etapa = 3; render(); }, 900); break;
      case "nova": estado.etapa = 0; estado.amostra = null; estado.local = false; estado.obs = ""; render(); tela.scrollTop = 0; break;
    }
  });

  pilha = [{ n: "inicio" }];
  render();
})();
