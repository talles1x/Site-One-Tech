/* =========================================================
   One Tech Films · utilitários compartilhados
   ========================================================= */

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

const REDUZ_MOVIMENTO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PONTEIRO_FINO = matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Escapa texto vindo do config antes de inserir como HTML. */
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Opções do formulário: os serviços + "Ainda não sei". */
const OPCOES_FORM = [...SERVICOS, SERVICO_INDECISO];

/** Só aceita links https ou caminhos do próprio site (bloqueia javascript:, data: etc.). */
const urlSegura = (url = "") => {
  const u = String(url).trim();
  return /^https:\/\//i.test(u) || /^(?![a-z][a-z0-9+.-]*:)[\w./-]+$/i.test(u) ? esc(u) : "#";
};

/** Link do WhatsApp: o número passa só com dígitos e a mensagem vai codificada. */
const linkWhats = (msg) =>
  `https://wa.me/${String(CONFIG.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

/** <picture> com WebP + JPG de fallback. `src` sem extensão. */
const picture = ({ src, alt = "", w, h, pos = "center", lazy = true, cls = "" }) => `
  <picture>
    <source srcset="${urlSegura(src + ".webp")}" type="image/webp">
    <img src="${urlSegura(src + ".jpg")}" alt="${esc(alt)}" width="${w}" height="${h}" ${lazy ? 'loading="lazy"' : ""} decoding="async"
      style="object-position:${esc(pos)}" class="${esc(cls)}">
  </picture>`;

const ICONES = {
  seta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  expandir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
};

/** Executa no máximo uma vez por frame. */
const porFrame = (fn) => {
  let agendado = false;
  return (...args) => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => {
      agendado = false;
      fn(...args);
    });
  };
};
