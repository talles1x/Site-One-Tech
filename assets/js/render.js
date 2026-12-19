/* =========================================================
   One Tech Films · RENDER
   Monta o conteúdo dinâmico a partir do config.js
   e configura os links de contato.
   ========================================================= */

(() => {
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ---------- Serviços ---------- */
  $("#lista-servicos").innerHTML = SERVICOS.map(
    (s, i) => `
    <li class="serv rv${i % 2 ? " d1" : ""}">
      <a class="serv__link" data-wpp="${esc(s.msg)}" data-cursor="link">
        <span class="serv__n mono">(${pad2(i + 1)})</span>
        <div>
          <h3 class="serv__titulo">${esc(s.titulo)}</h3>
          <p class="serv__desc">${esc(s.desc)}</p>
        </div>
        <ul class="tags" aria-label="Entregas">${s.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>
        <span class="serv__seta" aria-hidden="true">${ICONES.seta}</span>
      </a>
    </li>`,
  ).join("");

  /* ---------- Faixa animada (marquee) ---------- */
  const palavras = ["Filmagem", "Reels", "Fotografia", "Drone", "Design", "Identidade visual", "Gestão de mídia", "Estratégia"];
  const bloco = palavras.map((p) => `<span class="faixa__item">${p}<i class="dot"></i></span>`).join("");
  $("#faixa").innerHTML = bloco + bloco;

  /* ---------- Trabalhos: 4 na grade, o resto no carrossel ---------- */
  const NA_GRADE = 4;
  $("#lista-trabalhos").innerHTML = TRABALHOS.slice(0, NA_GRADE).map((t, i) => {
    const ehVideo = t.midia.tipo === "video";
    const midia = ehVideo
      ? `<video src="${urlSegura(t.midia.src)}" poster="${urlSegura(t.midia.poster + ".webp")}" muted loop playsinline preload="none"
           width="${t.midia.w}" height="${t.midia.h}" aria-hidden="true"></video>`
      : picture({ src: t.midia.src, alt: `${t.titulo}: ${t.categoria}`, w: t.midia.w, h: t.midia.h, pos: t.midia.pos });

    // card inteiro clicável: site do projeto > post no Instagram > tela cheia
    const destino = t.link || t.instagram;
    const acao = destino
      ? `<a class="trab__abrir" href="${urlSegura(destino)}" target="_blank" rel="noopener" data-cursor="ver" data-cursor-txt="${t.link ? "SITE" : "INSTA"}"
           aria-label="${t.link ? "Abrir o site de" : "Ver no Instagram:"} ${esc(t.titulo)} (abre em nova aba)"></a>`
      : `<button class="trab__abrir" type="button" data-cursor="ver" data-lightbox="${t.midia.tipo}"
           data-src="${urlSegura(ehVideo ? t.midia.src : t.midia.src + ".jpg")}" data-leg="${esc(t.titulo)} · ${esc(t.categoria)}"
           aria-label="Ver ${esc(t.titulo)} em tela cheia"></button>`;

    const destaque = t.destaque
      ? `<p class="trab__destaque"><b>${esc(t.destaque.num)}</b><span>${esc(t.destaque.txt)}</span></p>`
      : "";

    return `
    <article class="trab${ehVideo ? " trab--video" : ""} rv${i % 2 ? " d1" : ""}">
      <div class="trab__midia revela">${midia}</div>
      <div class="trab__topo mono"><span>P/${pad2(i + 1)}</span></div>
      <span class="trab__acao" aria-hidden="true">${destino ? ICONES.seta : ehVideo ? ICONES.play : ICONES.expandir}</span>
      <div class="trab__info">
        <div>
          <p class="trab__cat mono">${esc(t.categoria)}</p>
          <h3 class="trab__titulo">${esc(t.titulo)}</h3>
          <p class="trab__desc">${esc(t.desc)}</p>
          <ul class="tags" aria-label="Entregas">${t.entregas.map((e) => `<li class="tag">${esc(e)}</li>`).join("")}</ul>
          ${t.msg || t.instagram ? `<div class="trab__ctas">${
            t.msg ? `<a class="trab__cta" data-wpp="${esc(t.msg)}" data-cursor="link">Quero um projeto assim <span aria-hidden="true">↗</span></a>` : ""
          }${
            t.instagram
              ? `<a class="trab__cta trab__cta--ig" href="${urlSegura(t.instagram)}" target="_blank" rel="noopener" data-cursor="link"
                   aria-label="Ver ${esc(t.titulo)} no Instagram (abre em nova aba)">Ver no Instagram <span aria-hidden="true">↗</span></a>`
              : ""
          }</div>` : ""}
        </div>
        ${destaque}
      </div>
      ${acao}
    </article>`;
  }).join("");

  /* ---------- Mais trabalhos (carrossel) ---------- */
  const mais = TRABALHOS.slice(NA_GRADE);
  if (mais.length) {
    $("#lista-mais").innerHTML = mais
      .map((t) => {
        const ehVideo = t.midia.tipo === "video";
        // vídeo mostra o poster no card e toca no lightbox
        const capa = picture({
          src: ehVideo ? t.midia.poster : t.midia.src,
          alt: `${t.titulo}: ${t.categoria}`,
          w: t.midia.w,
          h: t.midia.h,
          pos: t.midia.pos,
        });
        const destino = t.link || t.instagram;
        const selo = t.link ? "Site" : t.instagram ? "Instagram" : ehVideo ? "Play" : "Ver";
        const info = `
          <span class="reel__selo mono">${selo} <span aria-hidden="true">↗</span></span>
          <span class="reel__info">
            <span class="reel__cat mono">${esc(t.categoria)}</span>
            <span class="reel__titulo">${esc(t.titulo)}</span>
          </span>`;
        const card = destino
          ? `<a class="reel__card" href="${urlSegura(destino)}" target="_blank" rel="noopener" data-cursor="ver"
               data-cursor-txt="${t.link ? "SITE" : "INSTA"}"
               aria-label="${esc(t.titulo)}: ${t.link ? "abrir o site" : "ver no Instagram"} (nova aba)">${capa}${info}</a>`
          : `<button class="reel__card" type="button" data-cursor="ver" data-lightbox="${t.midia.tipo}"
               data-src="${urlSegura(ehVideo ? t.midia.src : t.midia.src + ".jpg")}"
               data-leg="${esc(t.titulo)} · ${esc(t.categoria)}"
               aria-label="Ver ${esc(t.titulo)} em tela cheia">${capa}${info}</button>`;
        const cta = t.msg
          ? `<a class="trab__cta" data-wpp="${esc(t.msg)}" data-cursor="link">Quero um projeto assim <span aria-hidden="true">↗</span></a>`
          : "";
        return `<li class="reel">${card}${cta}</li>`;
      })
      .join("");
    $("#mais-trabalhos").hidden = false;
  }

  /* ---------- História (opcional) ---------- */
  if (CONFIG.historia.length) {
    const h = $("#historia");
    h.innerHTML = `<h3>Como tudo começou<span class="red">.</span></h3>` +
      CONFIG.historia.map((p) => `<p>${esc(p)}</p>`).join("");
    h.hidden = false;
  }

  /* ---------- Galeria (opcional) ---------- */
  if (GALERIA.length) {
    $("#filme").innerHTML = GALERIA.map(
      (g, i) => `
      <figure class="foto">
        <button type="button" class="revela" data-cursor="ver" data-lightbox="img" data-src="${urlSegura(g.src + ".jpg")}" data-leg="${esc(g.alt)}"
          aria-label="Ampliar: ${esc(g.alt)}">${picture({ src: g.src, alt: g.alt, w: g.w, h: g.h })}</button>
        <figcaption class="mono"><span>${pad2(i + 1)}A</span><span>${esc(g.alt)}</span></figcaption>
      </figure>`,
    ).join("");
    $("#galeria").hidden = false;
  }

  /* ---------- Depoimentos (opcional) ---------- */
  if (DEPOIMENTOS.length) {
    $("#lista-depoimentos").innerHTML = DEPOIMENTOS.map(
      (d, i) => `
      <figure class="depo rv${i ? " d" + Math.min(i, 3) : ""}">
        <div><div class="depo__aspas" aria-hidden="true">“</div><blockquote>${esc(d.texto)}</blockquote></div>
        <figcaption>
          <span class="depo__av">${d.foto ? `<img src="${urlSegura(d.foto)}" alt="" width="46" height="46" loading="lazy">` : esc(d.nome.trim()[0])}</span>
          <span><b>${esc(d.nome)}</b><span>${esc(d.empresa)}</span></span>
        </figcaption>
      </figure>`,
    ).join("");
    $("#depoimentos").hidden = false;
  }

  /* ---------- Marcas atendidas (opcional) ---------- */
  if (typeof CLIENTES !== "undefined" && CLIENTES.length) {
    const marca = (c) => `<li class="cliente">${
        c.logo
          ? `<img class="cliente__logo" src="${urlSegura(c.logo)}" alt="" width="72" height="72" loading="lazy">`
          : `<span class="cliente__logo cliente__logo--txt" aria-hidden="true">${esc(c.nome.trim()[0])}</span>`
      }<span class="cliente__nome">${esc(c.nome)}</span><i aria-hidden="true">✦</i></li>`;
    // repete até encher a faixa e duplica para o loop não ter emenda
    let base = CLIENTES;
    while (base.length < 8) base = base.concat(CLIENTES);
    const metade = base.map(marca).join("");
    $("#lista-clientes").innerHTML = metade + metade.replace(/<li class="cliente">/g, '<li class="cliente" aria-hidden="true">');
    $("#clientes").hidden = false;
  }

  /* ---------- FAQ (opcional) ---------- */
  if (typeof FAQ !== "undefined" && FAQ.length) {
    $("#lista-faq").innerHTML = FAQ.map(
      (f, i) => `
      <details class="faq__item rv"${i === 0 ? " open" : ""}>
        <summary data-cursor="link"><span class="mono">${pad2(i + 1)}</span><span class="faq__p">${esc(f.p)}</span><i aria-hidden="true"></i></summary>
        <p>${esc(f.r)}</p>
      </details>`,
    ).join("");
  } else {
    $("#faq").remove();
    $$('a[href="#faq"]').forEach((a) => a.remove());
  }

  /* ---------- Chips do formulário ---------- */
  // value = índice em OPCOES_FORM (usado pelo main.js para a dica e a frase de cada serviço)
  $("#chips-servicos").innerHTML = OPCOES_FORM.map(
    (s, i) =>
      `<label class="chip"><input type="checkbox" name="servicos" value="${i}"><span>${esc(s.titulo)}</span></label>`,
  ).join("");

  /* ---------- Links de contato ---------- */
  $$("[data-wpp]").forEach((a) => {
    a.href = linkWhats(a.dataset.wpp);
    a.target = "_blank";
    a.rel = "noopener";
  });

  $$("[data-ig]").forEach((a) => {
    a.href = `https://instagram.com/${encodeURIComponent(CONFIG.instagram)}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  if (CONFIG.email) {
    $$("[data-email]").forEach((a) => (a.href = `mailto:${encodeURIComponent(CONFIG.email).replace("%40", "@")}`));
  } else {
    $$(".so-com-email").forEach((el) => el.remove());
  }

  if (CONFIG.cidade) $("#cidade").textContent = ` · ${CONFIG.cidade}`;
  $("#ano").textContent = new Date().getFullYear();
})();
