/* LuxDomus — interações do site (sem dependências) */
(function () {
  "use strict";
  var d = document;
  d.documentElement.classList.add("js");

  /* Cabeçalho e botão do WhatsApp conforme a rolagem */
  var header = d.querySelector(".site-header");
  var fab = d.querySelector(".wa-fab");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (fab) fab.classList.toggle("is-visible", y > window.innerHeight * 0.55);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Menu do celular */
  var toggle = d.querySelector(".menu-toggle");
  var panel = d.getElementById("menu-celular");
  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    var use = toggle.querySelector("use");
    if (use) use.setAttribute("href", open ? "#i-close" : "#i-menu");
    panel.classList.toggle("is-open", open);
    d.body.classList.toggle("menu-open", open);
    if (header) header.classList.toggle("is-scrolled", open || (window.scrollY > 24));
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* Entrada suave dos blocos */
  var items = d.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Abertura: interruptor da iluminação externa */
  var hero = d.querySelector(".hero");
  var sw = d.getElementById("hero-luz");
  var swStatus = d.getElementById("hero-luz-status");
  if (sw && hero) {
    sw.addEventListener("click", function () {
      var on = sw.getAttribute("aria-checked") !== "true";
      sw.setAttribute("aria-checked", on ? "true" : "false");
      hero.classList.toggle("lights-off", !on);
      if (swStatus) swStatus.textContent = on ? "Ligada · cena Noite" : "Desligada";
    });
  }

  /* Soluções: no celular o escopo técnico abre com um toque; em telas maiores fica sempre aberto */
  var escopos = d.querySelectorAll(".scope-wrap");
  if (escopos.length && window.matchMedia) {
    var celular = window.matchMedia("(max-width: 520px)");
    var ajustarEscopos = function () {
      escopos.forEach(function (el, i) {
        el.open = celular.matches ? i === 0 : true;
        var resumo = el.querySelector("summary");
        if (resumo) resumo.tabIndex = celular.matches ? 0 : -1;
      });
    };
    ajustarEscopos();
    if (celular.addEventListener) celular.addEventListener("change", ajustarEscopos);
    else if (celular.addListener) celular.addListener(ajustarEscopos);
  }

  /* Ano no rodapé */
  var ano = d.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
