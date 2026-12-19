/* =========================================================
   One Tech Films · INTERAÇÕES
   Cada recurso é uma função independente, iniciada no fim.
   ========================================================= */

(() => {
  const html = document.documentElement;
  const body = document.body;
  const inicio = performance.now();

  /* ---------- Intro + entrada do hero ---------- */
  function iniciarIntro() {
    const loader = $("#loader");
    if (!html.classList.contains("intro")) {
      html.classList.add("pronto");
      loader.remove();
      return;
    }

    body.classList.add("travado");
    const minimo = new Promise((r) => setTimeout(r, 1000));
    const fontes = document.fonts ? document.fonts.ready : Promise.resolve();
    const limite = new Promise((r) => setTimeout(r, 1800)); // nunca segura o visitante

    Promise.race([Promise.all([minimo, fontes]), limite]).then(() => {
      loader.classList.add("sai");
      html.classList.add("pronto");
      body.classList.remove("travado");
      setTimeout(() => loader.remove(), 900);
    });
  }

  /* ---------- Timecode do REC (4x por segundo, pausa em aba oculta) ---------- */
  function iniciarTimecode() {
    const alvos = $$(".timecode");
    if (!alvos.length) return;
    const p = (n) => String(n).padStart(2, "0");
    const atualizar = () => {
      if (document.hidden) return;
      const s = Math.floor((performance.now() - inicio) / 1000);
      const txt = `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
      alvos.forEach((el) => (el.textContent = txt));
    };
    atualizar();
    setInterval(atualizar, 250);
  }

  /* ---------- Vídeo do hero ---------- */
  function iniciarVideoHero() {
    const video = $("#video-hero");
    const btn = $("#video-hero-btn");
    let pausadoPeloUsuario = false;

    const atualizarBotao = () => {
      btn.innerHTML = video.paused ? ICONES.play : ICONES.pause;
      btn.setAttribute("aria-label", video.paused ? "Tocar vídeo" : "Pausar vídeo");
    };

    btn.addEventListener("click", () => {
      pausadoPeloUsuario = !video.paused;
      video.paused ? video.play() : video.pause();
    });
    video.addEventListener("play", atualizarBotao);
    video.addEventListener("pause", atualizarBotao);

    if (REDUZ_MOVIMENTO) {
      video.pause();
      video.removeAttribute("autoplay");
    }

    // pausa quando sai da tela (economiza CPU e bateria)
    new IntersectionObserver(([e]) => {
      if (pausadoPeloUsuario || REDUZ_MOVIMENTO) return;
      e.isIntersecting ? video.play().catch(() => {}) : video.pause();
    }).observe(video);

    atualizarBotao();
  }

  /* ---------- Menu mobile ---------- */
  function iniciarMenu() {
    const burger = $("#burger");
    const gaveta = $("#menu-mobile");
    gaveta.inert = true;

    const alternar = (abrir) => {
      html.classList.toggle("menu-aberto", abrir);
      body.classList.toggle("travado", abrir);
      burger.setAttribute("aria-expanded", abrir);
      burger.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
      gaveta.inert = !abrir;
      if (abrir) setTimeout(() => $("a", gaveta).focus({ preventScroll: true }), 300);
    };

    burger.addEventListener("click", () => alternar(!html.classList.contains("menu-aberto")));
    $$("a", gaveta).forEach((a) => a.addEventListener("click", () => alternar(false)));
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && html.classList.contains("menu-aberto")) {
        alternar(false);
        burger.focus();
      }
    });
    matchMedia("(min-width: 981px)").addEventListener("change", (m) => m.matches && alternar(false));
  }

  /* ---------- Revelação ao rolar ---------- */
  function iniciarRevelacao() {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          if (e.target.matches(".rv, .mask")) e.target.classList.add("on");
          (alvos.get(e.target) || []).forEach((el) => el.classList.add("on"));
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    $$(".rv, .mask").forEach((el) => io.observe(el));

    // .revela começa 100% recortada (clip-path) e o Chrome não a considera visível.
    // Por isso observamos o elemento pai e revelamos as imagens dentro dele.
    const alvos = new Map();
    $$(".revela").forEach((el) => {
      const pai = el.parentElement;
      if (!alvos.has(pai)) {
        alvos.set(pai, []);
        io.observe(pai);
      }
      alvos.get(pai).push(el);
    });
  }

  /* ---------- Link ativo na navegação ---------- */
  function iniciarLinkAtivo() {
    const links = $$(".nav__links a");
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("ativo", a.hash === `#${e.target.id}`));
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  /* ---------- Manifesto palavra por palavra + eventos de rolagem ---------- */
  function iniciarRolagem() {
    const nav = $("#nav");
    const progresso = $("#progresso");
    const flutua = $("#flutua");
    const manifesto = $(".manifesto");

    manifesto.innerHTML = manifesto.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="palavra${/criar|conectar/i.test(w) ? " destaque" : ""}">${esc(w)}</span>`)
      .join(" ");
    const palavras = $$(".palavra", manifesto);

    let ultimoY = scrollY;

    const aoRolar = porFrame(() => {
      const y = scrollY;
      const total = document.documentElement.scrollHeight - innerHeight;
      progresso.style.transform = `scaleX(${total > 0 ? y / total : 0})`;

      nav.classList.toggle("solida", y > 40);
      const descendo = y > ultimoY;
      nav.classList.toggle("oculta", descendo && y > innerHeight * 0.9 && !html.classList.contains("menu-aberto"));
      ultimoY = y;

      flutua.classList.toggle("on", y > innerHeight * 0.75);

      const r = manifesto.getBoundingClientRect();
      const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3);
      const n = REDUZ_MOVIMENTO ? palavras.length : Math.round(Math.min(1, Math.max(0, p)) * palavras.length);
      palavras.forEach((w, i) => w.classList.toggle("on", i < n));
    });

    addEventListener("scroll", aoRolar, { passive: true });
    addEventListener("resize", aoRolar);
    aoRolar();
  }

  /* ---------- Vídeos dos cards: hover no desktop, autoplay ao aparecer no celular ---------- */
  function iniciarVideosCards() {
    $$(".trab video").forEach((video) => {
      const card = video.closest(".trab");
      if (REDUZ_MOVIMENTO) return;
      if (PONTEIRO_FINO) {
        card.addEventListener("mouseenter", () => video.play().catch(() => {}));
        card.addEventListener("mouseleave", () => video.pause());
      } else {
        new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), {
          threshold: 0.6,
        }).observe(video);
      }
    });
  }

  /* ---------- Carrosséis (galeria e "mais trabalhos"): arrastar com o mouse + setas ---------- */
  let arrastou = false;
  function carrossel(trilho, ant, prox) {
    if (!trilho || !trilho.children.length) return;
    let ativo = false, x0 = 0, scroll0 = 0;

    trilho.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      ativo = true;
      arrastou = false;
      x0 = e.clientX;
      scroll0 = trilho.scrollLeft;
      trilho.classList.add("arrastando");
    });
    addEventListener("pointermove", (e) => {
      if (!ativo) return;
      if (Math.abs(e.clientX - x0) > 6) arrastou = true;
      trilho.scrollLeft = scroll0 - (e.clientX - x0);
    });
    addEventListener("pointerup", () => {
      ativo = false;
      trilho.classList.remove("arrastando");
    });
    // depois de arrastar, soltar o mouse não abre o link do card
    trilho.addEventListener(
      "click",
      (e) => {
        if (!arrastou || !e.target.closest("a")) return;
        e.preventDefault();
        arrastou = false;
      },
      true,
    );
    // imagens e links não "saem voando" ao arrastar
    trilho.addEventListener("dragstart", (e) => e.preventDefault());

    const passo = () => (trilho.firstElementChild?.offsetWidth || 300) + 16;
    prox.addEventListener("click", () => trilho.scrollBy({ left: passo(), behavior: "smooth" }));
    ant.addEventListener("click", () => trilho.scrollBy({ left: -passo(), behavior: "smooth" }));

    // setas apagadas no início e no fim
    const atualizar = () => {
      const max = trilho.scrollWidth - trilho.clientWidth - 2;
      ant.disabled = trilho.scrollLeft <= 2;
      prox.disabled = trilho.scrollLeft >= max;
    };
    trilho.addEventListener("scroll", porFrame(atualizar), { passive: true });
    addEventListener("resize", porFrame(atualizar));
    atualizar();
  }

  function iniciarCarrosseis() {
  }

  /* ---------- Lightbox ---------- */
  function iniciarLightbox() {
    const lb = $("#lightbox");
    const conteudo = $("#lightbox-conteudo");
    const fechar = $("#lightbox-fechar");
    let origem = null;

    const abrir = (el) => {
      if (arrastou) return (arrastou = false);
      const { lightbox: tipo, src, leg } = el.dataset;
      origem = el;
      // monta com elementos (e não innerHTML) para nenhum texto virar código
      const midia = document.createElement(tipo === "video" ? "video" : "img");
      if (tipo === "video") Object.assign(midia, { autoplay: true, loop: true, playsInline: true, controls: true });
      else midia.alt = leg;
      midia.src = src;
      const legenda = document.createElement("p");
      legenda.className = "lightbox__leg mono";
      legenda.textContent = leg;
      conteudo.replaceChildren(midia, legenda);
      lb.hidden = false;
      body.classList.add("travado");
      requestAnimationFrame(() => lb.classList.add("on"));
      fechar.focus();
    };

    const fecharLb = () => {
      if (lb.hidden) return;
      lb.classList.remove("on");
      body.classList.remove("travado");
      setTimeout(() => {
        lb.hidden = true;
        conteudo.innerHTML = "";
      }, 400);
      origem?.focus({ preventScroll: true });
    };

    document.addEventListener("click", (e) => {
      const alvo = e.target.closest("[data-lightbox]");
      if (alvo) abrir(alvo);
    });
    fechar.addEventListener("click", fecharLb);
    lb.addEventListener("click", (e) => e.target === lb && fecharLb());
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") fecharLb();
      if (e.key === "Tab") {
        e.preventDefault(); // único elemento focável é o botão fechar
        fechar.focus();
      }
    });
  }

  /* ---------- Formulário → mensagem pronta no WhatsApp ---------- */
  function iniciarFormulario() {
    const form = $("#form-contato");
    const nome = $("#f-nome");
    const status = $("#form-status");
    const campoNome = nome.closest(".campo");
    const erroNome = $("#f-nome-erro");

    const validar = () => {
      const ok = nome.value.trim().length >= 2;
      campoNome.classList.toggle("erro", !ok);
      nome.setAttribute("aria-invalid", !ok);
      erroNome.textContent = ok ? "" : "Como podemos te chamar? Digite seu nome.";
      return ok;
    };

    // mensagem personalizada para cada serviço marcado
    const dicas = $("#dicas-servicos");
    const marcados = () => $$("#chips-servicos input:checked").map((i) => OPCOES_FORM[+i.value]);
    $("#chips-servicos").addEventListener("change", () => {
      const lista = marcados();
      dicas.innerHTML = lista
        .map((s) => `<li class="dica"><span class="dot" aria-hidden="true"></span><p><b>${esc(s.titulo)}:</b> ${esc(s.dica)}</p></li>`)
        .join("");
      $("#f-msg").placeholder = lista.length ? "Escreva aqui os detalhes acima…" : "";
    });

    nome.addEventListener("blur", () => nome.value && validar());
    nome.addEventListener("input", () => campoNome.classList.contains("erro") && validar());

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.className = "form__status";
      if (!validar()) {
        nome.focus();
        return;
      }

      const dados = new FormData(form);
      const empresa = dados.get("empresa").trim();
      const servicos = marcados();
      const ideia = dados.get("mensagem").trim();

      const linhas = [`Oi! Sou ${dados.get("nome").trim()}${empresa ? ` (${empresa})` : ""}.`];
      if (servicos.length) {
        linhas.push("", "Tenho interesse em:");
        servicos.forEach((s) => linhas.push(`• ${s.titulo}: ${s.frase}`));
      }
      if (ideia) linhas.push("", `Sobre a ideia: ${ideia}`);
      linhas.push("", "Vim pelo site da One Tech Films.");

      const url = linkWhats(linhas.join("\n"));
      const janela = window.open(url, "_blank");
      if (janela) janela.opener = null;
      else location.href = url;

      status.textContent = "Pronto! Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar.";
      status.classList.add("ok");
    });
  }

  /* ---------- Cursor personalizado + botões magnéticos (desktop) ---------- */
  function iniciarCursor() {
    if (!PONTEIRO_FINO || REDUZ_MOVIMENTO) return;
    const cursor = $("#cursor");
    const ponto = $("#cursor-ponto");
    let mx = -100, my = -100, cx = mx, cy = my, rodando = false;

    const animar = () => {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      if (Math.abs(mx - cx) + Math.abs(my - cy) > 0.3) requestAnimationFrame(animar);
      else rodando = false;
    };

    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      ponto.style.transform = `translate(${mx}px, ${my}px)`;
      cursor.classList.add("ativo");
      ponto.classList.add("ativo");
      if (!rodando) {
        rodando = true;
        requestAnimationFrame(animar);
      }
    });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("ativo");
      ponto.classList.remove("ativo");
    });

    document.addEventListener("mouseover", (e) => {
      const alvo = e.target.closest("[data-cursor], a, button, label");
      cursor.classList.remove("link", "ver");
      cursor.textContent = "";
      if (!alvo) return;
      if (alvo.dataset.cursor === "ver") {
        cursor.classList.add("ver");
        cursor.textContent = alvo.dataset.cursorTxt || "VER";
      } else {
        cursor.classList.add("link");
      }
    });

    $$(".btn, .social a, .btn-redondo").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  /* ---------- Inicialização ---------- */
  /* ---------- Mural: o mosaico sobe e o nome atravessa a tela ----------
     A área fica presa (sticky) enquanto a rolagem percorre o .mural.
     p vai de 0 a 1 nesse trecho: as fotos sobem o quanto sobram além da tela
     e o nome nasce acima da borda, cruza o centro e sai por baixo. */
  function iniciarMural() {
    const mural = $("#galeria"), painel = $(".mural__painel"), grade = $("#filme"), nome = $("#mural-nome");
    if (!mural || mural.hidden || !painel || REDUZ_MOVIMENTO) return;
    let pedido = false;
    const passo = () => {
      pedido = false;
      const r = mural.getBoundingClientRect();
      const tela = painel.clientHeight;
      if (r.bottom < 0 || r.top > tela) return;
      const curso = mural.offsetHeight - tela;
      if (curso <= 0) return;
      const p = Math.min(1, Math.max(0, -r.top / curso));
      const sobra = Math.max(0, grade.offsetHeight - tela);
      grade.style.transform = `translate3d(0, ${(-p * sobra).toFixed(1)}px, 0)`;
      const meia = tela / 2 + nome.offsetHeight / 2 + 10;
      nome.style.transform = `translate3d(0, ${(-meia + p * 2 * meia).toFixed(1)}px, 0)`;
    };
    const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(passo); } };
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    passo();
  }

  /* ---------- Contador: dígitos do topo giram até o valor ---------- */
  function iniciarContadores() {
    if (REDUZ_MOVIMENTO) return;
    const colunas = [];
    $$(".hero__provas b").forEach((b) => {
      if (!/\d/.test(b.textContent)) return;
      b.setAttribute("aria-label", b.textContent);
      b.innerHTML = [...b.textContent].map((c) => {
        if (!/\d/.test(c)) return c === " " ? "&nbsp;" : c;
        const voltas = 2;
        const pilha = Array.from({ length: voltas * 10 + Number(c) + 1 }, (_, k) => `<i>${k % 10}</i>`).join("");
        colunas.push({ alvo: voltas * 10 + Number(c) });
        return `<span class="odo" aria-hidden="true"><span>${pilha}</span></span>`;
      }).join("");
    });
    const els = $$(".hero__provas .odo > span");
    setTimeout(() => els.forEach((el, i) => {
      el.style.transitionDelay = `${i * 140}ms`;
      el.style.transform = `translateY(${-colunas[i].alvo * 1.1}em)`;
    }), 2600);
  }

  /* ---------- Abertura: a camada queima e revela o site (WebGL) ---------- */
  function iniciarQueima() {
    const cv = $("#queima");
    if (!cv) return;
    if (REDUZ_MOVIMENTO) { cv.remove(); return; }
    const fim = () => cv.remove();
    const gl = cv.getContext("webgl", { premultipliedAlpha: false, alpha: true });
    const comeca = (fn) => {
      const ld = $("#loader");
      if (!html.classList.contains("intro") || !ld) return requestAnimationFrame(fn);
      const mo = new MutationObserver(() => { if (ld.classList.contains("sai")) { mo.disconnect(); fn(); } });
      mo.observe(ld, { attributes: true, attributeFilter: ["class"] });
    };
    if (!gl) {
      comeca(() => { cv.classList.add("sem-webgl"); setTimeout(fim, 1200); });
      return;
    }
    const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    const fs = `precision mediump float;uniform vec2 r;uniform float t;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
      void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.)*3.2;
        float v=fbm(q)*.75+(1.-uv.y)*.25;
        float lim=t*1.45-.2;float d=v-lim;
        if(d<0.)discard;
        float borda=smoothstep(.09,0.,d);float brasa=smoothstep(.025,0.,d);
        vec3 c=mix(vec3(.039),vec3(.88,.02,0.),borda);c=mix(c,vec3(1.,.72,.35),brasa);
        gl_FragColor=vec4(c,1.);}`;
    const sh = (tipo, src) => { const o = gl.createShader(tipo); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { comeca(() => { cv.classList.add("sem-webgl"); setTimeout(fim, 1200); }); return; }
    gl.useProgram(pr);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const lp = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(lp);
    gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(pr, "r"), ut = gl.getUniformLocation(pr, "t");
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(ur, cv.width, cv.height);
    const desenha = (t) => { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(ut, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    desenha(0);
    cv.classList.add("webgl");
    comeca(() => {
      const t0 = performance.now(), dur = 1700;
      const passo = (agora) => {
        const k = Math.min(1, (agora - t0) / dur);
        desenha(1 - Math.pow(1 - k, 2));
        k < 1 ? requestAnimationFrame(passo) : fim();
      };
      requestAnimationFrame(passo);
    });
  }

  /* ---------- Raiz: foto sai do zoom e ganha cor; frase em fatias ---------- */
  function iniciarRaiz() {
    const sec = $("#raiz");
    if (!sec) return;
    $$("[data-fatia]").forEach((el) => {
      const dentro = el.innerHTML;
      el.innerHTML = "";
      el.classList.add("fatiado");
      const base = document.createElement("span");
      base.className = "base";
      base.innerHTML = dentro;
      el.appendChild(base);
      const N = 40;
      for (let i = 0; i < N; i++) {
        const f = document.createElement("i");
        f.setAttribute("aria-hidden", "true");
        f.innerHTML = dentro;
        const a = Math.max(0, (i * 100) / N - 0.6), z = Math.min(100, ((i + 1) * 100) / N + 0.6);
        f.style.clipPath = `inset(${a.toFixed(3)}% 0 ${(100 - z).toFixed(3)}% 0)`;
        f.style.setProperty("--i", i);
        el.appendChild(f);
      }
      const io = new IntersectionObserver((es) => {
        if (!es[0].isIntersecting) return;
        el.classList.add("fatias-on");
        setTimeout(() => el.classList.add("fatias-fim"), 1400);
        io.disconnect();
      }, { threshold: 0.4 });
      io.observe(el);
    });
    if (REDUZ_MOVIMENTO) return;
    const foto = $(".raiz__foto", sec), txt = $(".raiz__txt", sec);
    let pedido = false;
    const cl = (x) => Math.min(1, Math.max(0, x));
    const passo = () => {
      pedido = false;
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = cl((vh - r.top) / (vh + r.height));
      const z = 1.28 - 0.28 * cl(p * 1.8);
      foto.style.transform = `translate3d(0, ${((p - 0.5) * 120).toFixed(1)}px, 0) scale(${z.toFixed(4)})`;
      sec.style.setProperty("--cor", cl((p - 0.25) / 0.3).toFixed(3));
      sec.style.setProperty("--txt", cl((p - 0.4) / 0.15).toFixed(3));
      txt.style.transform = `translate3d(0, calc(-50% + ${((0.5 - p) * 60).toFixed(1)}px), 0)`;
    };
    const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(passo); } };
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    passo();
  }

  /* ---------- Showreel: a grade 3x3 se afasta e revela os trabalhos ---------- */
  function iniciarShowreel() {
    const tr = $("#showreel");
    if (!tr) return;
    const cena = $(".sreel__cena", tr), vid = $(".sreel__video", tr);
    if (vid) {
      new IntersectionObserver((es) => {
        es[0].isIntersecting ? vid.play().catch(() => {}) : vid.pause();
      }, { threshold: 0.15 }).observe(tr);
    }
    if (REDUZ_MOVIMENTO) return;
    let pedido = false;
    const cl = (x) => Math.min(1, Math.max(0, x));
    const passo = () => {
      pedido = false;
      const r = tr.getBoundingClientRect(), tela = innerHeight;
      const curso = tr.offsetHeight - tela;
      if (curso <= 0 || r.bottom < 0 || r.top > tela) return;
      const p = cl(-r.top / curso);
      const k = p < 0.12 ? 0 : cl((p - 0.12) / 0.7);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      cena.style.setProperty("--s", (1 - e * 0.66).toFixed(4));
      cena.style.setProperty("--lado", cl((k - 0.08) / 0.5).toFixed(3));
    };
    const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(passo); } };
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    passo();
  }

  /* ---------- Caixa "Mais trabalhos" ---------- */
  function iniciarGaveta() {
    const g = $("#gaveta-mais"), abrir = $("#abrir-mais"), fechar = $("#fechar-mais");
    if (!g || !abrir) return;
    const sai = () => {
      g.classList.remove("aberta");
      body.classList.remove("travado");
      setTimeout(() => { g.hidden = true; }, 350);
      abrir.focus();
    };
    abrir.addEventListener("click", () => {
      g.hidden = false;
      body.classList.add("travado");
      requestAnimationFrame(() => g.classList.add("aberta"));
      fechar.focus();
    });
    fechar.addEventListener("click", sai);
    g.addEventListener("click", (e) => { if (e.target === g) sai(); });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !g.hidden && $("#lightbox").hidden) sai();
    });
  }

  iniciarQueima();
  iniciarIntro();
  iniciarTimecode();
  iniciarVideoHero();
  iniciarMenu();
  iniciarRevelacao();
  iniciarLinkAtivo();
  iniciarRolagem();
  iniciarVideosCards();
  iniciarCarrosseis();
  iniciarLightbox();
  iniciarFormulario();
  iniciarCursor();
  iniciarMural();
  iniciarContadores();
  iniciarRaiz();
  iniciarShowreel();
  iniciarGaveta();
})();
