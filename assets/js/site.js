/* LuxDomus — interações do site (sem dependências) */
(function () {
  "use strict";
  var d = document;
  d.documentElement.classList.add("js");

  /* Cabeçalho e botão do WhatsApp conforme a rolagem */
  var header = d.querySelector(".site-header");
  var fab = d.querySelector(".wa-fab");
  var contatoNaTela = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    /* o botão flutuante some na seção de contato, para não cobrir o formulário */
    if (fab) fab.classList.toggle("is-visible", y > window.innerHeight * 0.55 && !contatoNaTela);
  }
  var contato = d.getElementById("contato");
  if (contato && fab && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      contatoNaTela = entries[0].isIntersecting;
      onScroll();
    }, { rootMargin: "0px 0px -35% 0px" }).observe(contato);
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

  /* Pedido de orçamento: monta a mensagem no próprio aparelho e abre o WhatsApp.
     Nada é enviado a servidor; o visitante confere a mensagem antes de mandar. */
  var form = d.getElementById("orcamento");
  if (form) {
    var WHATSAPP = "https://wa.me/5548988170682?text=";
    var ABERTURA = "Olá! Vim pelo site da LuxDomus e quero um orçamento.";
    var status = d.getElementById("q-status");
    var emailLink = d.getElementById("q-email");
    var obrigatorios = [["q-nome", "q-nome-erro"], ["q-cidade", "q-cidade-erro"]];

    var texto = function (id) {
      var el = d.getElementById(id);
      return el ? el.value.replace(/[ \t]+/g, " ").trim() : "";
    };
    var marcados = function (name) {
      return Array.prototype.map.call(
        form.querySelectorAll('input[name="' + name + '"]:checked'),
        function (el) { return el.value; }
      );
    };
    var maiuscula = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };

    var montarMensagem = function (negrito) {
      var b = negrito ? "*" : "";
      var linha = function (rotulo, valor) { return b + rotulo + ":" + b + " " + valor; };
      var tipo = marcados("q-tipo")[0] || "";
      var fase = marcados("q-fase")[0] || "";
      var servicos = marcados("q-servico");
      var obra = tipo ? (fase ? tipo + ", " + fase : tipo) : maiuscula(fase);
      var linhas = [ABERTURA, ""];
      if (texto("q-nome")) linhas.push(linha("Nome", texto("q-nome")));
      if (texto("q-cidade")) linhas.push(linha("Cidade", texto("q-cidade")));
      if (obra) linhas.push(linha("Obra", obra));
      if (servicos.length) linhas.push(linha("Preciso de", servicos.join(", ")));
      if (texto("q-msg")) linhas.push(linha("Sobre a obra", texto("q-msg")));
      return linhas.join("\n");
    };

    var marcarErro = function (campo, erroId, temErro) {
      campo.setAttribute("aria-invalid", temErro ? "true" : "false");
      var erro = d.getElementById(erroId);
      if (erro) erro.hidden = !temErro;
    };
    var validar = function () {
      var primeiro = null;
      obrigatorios.forEach(function (par) {
        var campo = d.getElementById(par[0]);
        if (!campo) return;
        var vazio = campo.value.trim().length < 2;
        marcarErro(campo, par[1], vazio);
        if (vazio && !primeiro) primeiro = campo;
      });
      if (primeiro) primeiro.focus();
      return !primeiro;
    };
    obrigatorios.forEach(function (par) {
      var campo = d.getElementById(par[0]);
      if (!campo) return;
      campo.addEventListener("input", function () {
        if (campo.getAttribute("aria-invalid") === "true" && campo.value.trim().length >= 2) {
          marcarErro(campo, par[1], false);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) status.textContent = "";
      if (!validar()) return;
      var url = WHATSAPP + encodeURIComponent(montarMensagem(true));
      /* abre como um link comum em nova aba; se o navegador bloquear, o link abaixo resolve */
      var abrir = d.createElement("a");
      abrir.href = url;
      abrir.target = "_blank";
      abrir.rel = "noopener";
      d.body.appendChild(abrir);
      abrir.click();
      abrir.remove();
      if (status) {
        var link = d.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Não abriu? Toque aqui.";
        status.appendChild(d.createTextNode("Abrimos o WhatsApp com o seu pedido. "));
        status.appendChild(link);
      }
    });

    if (emailLink) {
      emailLink.addEventListener("click", function () {
        emailLink.href = "mailto:contato@luxdomus.com.br" +
          "?subject=" + encodeURIComponent("Pedido de orçamento pelo site") +
          "&body=" + encodeURIComponent(montarMensagem(false));
      });
    }
  }

  /* Ano no rodapé */
  var ano = d.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
