(function () {
  "use strict";

  const $ = (seletor, base) => (base || document).querySelector(seletor);
  const $$ = (seletor, base) => Array.from((base || document).querySelectorAll(seletor));

  $$("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

  iniciarMenu();
  iniciarCamadas();
  iniciarDemos();
  iniciarProcesso();
  iniciarAbas();
  iniciarRecado();

  function iniciarMenu() {
    const botao = $(".menu-botao");
    const menu = $("#menu");
    if (!botao || !menu) return;

    function alternar(aberto) {
      menu.classList.toggle("aberto", aberto);
      botao.setAttribute("aria-expanded", String(aberto));
      botao.textContent = aberto ? "Fechar" : "Menu";
    }

    botao.addEventListener("click", () => alternar(!menu.classList.contains("aberto")));
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) alternar(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("aberto")) {
        alternar(false);
        botao.focus();
      }
    });
  }

  // Abertura: separa a camada escolhida no objeto isométrico.
  function iniciarCamadas() {
    const cena = $("#cena");
    if (!cena) return;
    const iso = $(".iso", cena);
    const placas = $$(".pl", cena);
    const botoes = $$(".cam button");

    function arrumar(escolhida, junto) {
      let z = 0;
      placas.forEach((placa, i) => {
        const acima = i === escolhida; // a placa logo acima da escolhida se afasta
        const vao = i === 0 ? 2 : junto ? 28 : acima ? 250 : escolhida === 4 ? 92 : 44;
        const longe = vao > 200;
        if (i) z += 25 + vao;
        placa.style.setProperty("--z", `${z}px`);
        placa.style.setProperty("--g", `${vao}px`);
        placa.style.setProperty("--so", i ? (longe ? 0.13 : 0.3) : 0.4);
        placa.style.setProperty("--b", longe ? "34px" : "18px");
      });
      iso.style.top = `${50 + z * 0.052}%`;
    }

    function escolher(n) {
      botoes.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.p) === n)));
      arrumar(n, false);
    }

    botoes.forEach((b) => b.addEventListener("click", () => escolher(Number(b.dataset.p))));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return escolher(3);
    arrumar(3, true);
    let mexeu = false;
    botoes.forEach((b) => b.addEventListener("click", () => (mexeu = true)));
    setTimeout(() => mexeu || escolher(3), 450);
  }

  // Processo: acende os passos e aproxima as peças do logo conforme a rolagem.
  function iniciarProcesso() {
    const secao = $("#processo");
    if (!secao) return;
    const z = $(".z3d", secao);
    const passos = $$("li", secao);
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pedido = 0;

    function atualizar() {
      pedido = 0;
      const topos = passos.map((p) => p.getBoundingClientRect().top);
      const inicio = topos[0];
      const fim = topos[topos.length - 1];
      const k = Math.min(1, Math.max(0, (innerHeight * 0.62 - inicio) / (fim - inicio)));
      if (!calmo) z.style.setProperty("--a", (1 - k).toFixed(3));
      passos.forEach((p, i) => p.classList.toggle("on", topos[i] < innerHeight * 0.65));
    }
    const pedir = () => (pedido = pedido || requestAnimationFrame(atualizar));

    // Fora da tela, nada é calculado.
    new IntersectionObserver((e) => {
      const visivel = e[e.length - 1].isIntersecting;
      if (visivel) {
        addEventListener("scroll", pedir, { passive: true });
        pedir();
      } else removeEventListener("scroll", pedir);
    }, { rootMargin: "100px" }).observe(secao);
    atualizar();
  }

  // Demonstrações por setor: tudo acontece no navegador, com dados fictícios.
  function iniciarDemos() {
    const compra = $("[data-compra]");
    if (!compra) return;
    const plural = (n, um, varios) => (n === 1 ? um : varios);

    $$("[data-repor]").forEach((b) => {
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        const incluir = b.getAttribute("aria-pressed") === "false";
        b.setAttribute("aria-pressed", String(incluir));
        b.firstChild.textContent = incluir ? "Na lista" : "Repor";
        const n = $$('[data-repor][aria-pressed="true"]').length;
        compra.textContent = n;
        $("[data-compra-rotulo]").textContent = plural(n, "item na lista de compra", "itens na lista de compra");
      });
    });

    const colunas = $$(".kanban .col");
    $$("[data-avancar]").forEach((b) =>
      b.addEventListener("click", () => {
        const cartao = b.closest(".cartao");
        const destino = colunas[colunas.indexOf(b.closest(".col")) + 1];
        $(".cartoes", destino).prepend(cartao);
        cartao.classList.remove("chegou");
        void cartao.offsetWidth; // reinicia a animação
        cartao.classList.add("chegou");
        $("[data-kanban-aviso]").textContent = `${$("b", cartao).textContent}: ${$("h4", destino).textContent.toLowerCase()}`;
        if (destino === colunas[colunas.length - 1]) {
          b.remove();
          cartao.tabIndex = -1;
          cartao.focus({ preventScroll: true });
        } else b.focus({ preventScroll: true });
      })
    );

    $$("[data-confirmar]").forEach((b) =>
      b.addEventListener("click", () => {
        const horario = b.closest(".con");
        horario.classList.remove("pend");
        b.remove();
        horario.tabIndex = -1;
        horario.focus({ preventScroll: true });
        const n = $$(".con.pend").length;
        $("[data-pendentes]").textContent = n || "";
        $("[data-pendentes-rotulo]").textContent = n ? plural(n, "horário a confirmar", "horários a confirmar") : "Todos confirmados";
      })
    );

    const ordens = $$("[data-ordem]");
    ordens.forEach((b) =>
      b.addEventListener("click", () => {
        ordens.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
        $("[data-ordem-det]").textContent = b.dataset.ordem;
      })
    );
  }

  // Sem JavaScript, os quatro painéis aparecem em sequência.
  function iniciarAbas() {
    const base = $("[data-abas]");
    if (!base) return;
    const lista = $(".abas", base);
    const abas = $$("button", lista);
    const paineis = abas.map((aba) => document.getElementById(aba.getAttribute("aria-controls")));

    lista.setAttribute("role", "tablist");
    abas.forEach((aba, i) => {
      aba.setAttribute("role", "tab");
      paineis[i].setAttribute("role", "tabpanel");
      paineis[i].setAttribute("aria-labelledby", aba.id);
      paineis[i].tabIndex = 0;
      aba.addEventListener("click", () => ativar(i));
      aba.addEventListener("keydown", (e) => {
        const ultimo = abas.length - 1;
        const destino = {
          ArrowRight: i === ultimo ? 0 : i + 1,
          ArrowDown: i === ultimo ? 0 : i + 1,
          ArrowLeft: i === 0 ? ultimo : i - 1,
          ArrowUp: i === 0 ? ultimo : i - 1,
          Home: 0,
          End: ultimo,
        }[e.key];
        if (destino === undefined) return;
        e.preventDefault();
        ativar(destino);
        abas[destino].focus();
      });
    });

    function ativar(indice) {
      abas.forEach((aba, i) => {
        aba.setAttribute("aria-selected", String(i === indice));
        aba.tabIndex = i === indice ? 0 : -1;
        paineis[i].hidden = i !== indice;
      });
    }
    ativar(0);
  }

  function iniciarRecado() {
    const form = $("#recado");
    if (!form) return;
    const texto = $("#r-texto");
    const nome = $("#r-nome");
    const empresa = $("#r-empresa");
    const erro = $("#r-erro");
    form.noValidate = true;

    function montar() {
      const recado = texto.value.trim();
      if (!recado) {
        erro.textContent = "Conte o que você quer construir ou melhorar. Uma frase já basta.";
        texto.setAttribute("aria-invalid", "true");
        texto.focus();
        return null;
      }
      const quem = [nome.value.trim(), empresa.value.trim()].filter(Boolean).join(", ");
      return `Olá! Vim pelo site da Zentrix.\n\n${recado}${quem ? `\n\n${quem}` : ""}`;
    }

    texto.addEventListener("input", () => {
      erro.textContent = "";
      texto.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const mensagem = montar();
      if (mensagem) window.open(`${form.action}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
    });

    $("#r-email").addEventListener("click", () => {
      const mensagem = montar();
      if (!mensagem) return;
      const corpo = encodeURIComponent(mensagem.replace(/\n/g, "\r\n"));
      window.location.href = `mailto:zentrixdigital.dev@gmail.com?subject=${encodeURIComponent("Contato pelo site Zentrix")}&body=${corpo}`;
    });
  }
})();
