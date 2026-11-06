/* =========================================================
   One Tech Films · roda antes da pintura (sem defer)
   Marca a página como "com JS" e decide se a intro roda (1x por sessão).
   Fica em arquivo próprio para a CSP não precisar liberar script inline.
   ========================================================= */
(function (d) {
  d.classList.add("js");
  try {
    if (!sessionStorage.getItem("ot-intro") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      d.classList.add("intro");
      sessionStorage.setItem("ot-intro", "1");
    }
  } catch (e) {}
})(document.documentElement);
