(function () {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  window.scrollTo(0, 0);

  // ---- Intro / Welcome screen (mobile) ----
  (function intro() {
    const el = document.getElementById("welcome-screen");
    const docEl = document.documentElement;
    if (!el) return;
    if (docEl.classList.contains("ws-skip")) {
      el.remove();
      return;
    }

    const START = performance.now();
    const MIN_SHOW = 1200; // mantém a assinatura visual sem bloquear o conteúdo por 2,1 s
    const loaded = document.readyState === "complete";

    docEl.classList.add("ws-lock");
    document.body.classList.add("ws-lock");

    // 1) logo sobe e aparece (logo após o painel começar a entrar)
    setTimeout(function () {
      el.classList.add("is-logo-intro");
    }, 360);

    // 2) brilho em loop enquanto o restante da página carrega
    setTimeout(function () {
      el.classList.remove("is-logo-intro");
      el.classList.add("is-loop");
    }, 900);

    function finish() {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      el.classList.remove("is-bg-intro", "is-logo-intro", "is-loop");
      el.classList.add("is-outro");
      setTimeout(function () {
        el.remove();
        docEl.classList.remove("ws-lock");
        document.body.classList.remove("ws-lock");
      }, 620);
    }

    function maybeFinish() {
      const waited = performance.now() - START;
      setTimeout(finish, Math.max(0, MIN_SHOW - waited));
    }

    if (loaded) {
      maybeFinish();
    } else {
      window.addEventListener("load", maybeFinish, { once: true });
      setTimeout(finish, 6000); // rede de segurança
    }
  })();

  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const year = document.querySelector("#year");
  const benefitItems = document.querySelectorAll(".benefit-item");
  const revealTargets = document.querySelectorAll(".reveal, .card, .benefit-item, .steps article, .contact-section");
  const revealItems = Array.from(revealTargets);
  const animatedItems = document.querySelectorAll(
    ".zx-tile--chart, .productivity-line, .cost-line, .status-dot, .avatar-halo, .avatar-ring"
  );
  const storageKey = "zentrix-theme";

  const savedTheme = localStorage.getItem(storageKey);
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute("aria-pressed", String(theme === "light"));
    toggle.setAttribute("aria-label", theme === "light" ? "Ativar tema escuro" : "Ativar tema claro");
    localStorage.setItem(storageKey, theme);
  }

  applyTheme(initialTheme);

  toggle.addEventListener("click", function () {
    applyTheme(root.dataset.theme === "light" ? "dark" : "light");
  });

  benefitItems.forEach(function (item) {
    const trigger = item.querySelector(".benefit-trigger");

    trigger.addEventListener("click", function () {
      const willOpen = !item.classList.contains("is-open");

      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });

  revealItems.forEach(function (item, index) {
    item.classList.add("reveal-item");

    if (item.matches(".steps article")) {
      item.classList.add("step-reveal");
      item.style.transitionDelay = `${Array.from(item.parentElement.children).indexOf(item) * 120}ms`;
      return;
    }

    if (item.matches(".card")) {
      item.classList.add("card-reveal");
      item.style.transitionDelay = `${Array.from(item.parentElement.children).indexOf(item) * 110}ms`;
      return;
    }

    item.style.transitionDelay = `${Math.min((index % 4) * 65, 195)}ms`;
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  // Animacoes decorativas infinitas so trabalham enquanto estao na tela.
  // Isso preserva o efeito e evita composicao/GPU nas secoes invisiveis.
  if ("IntersectionObserver" in window) {
    const motionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle("is-motion-visible", entry.isIntersecting);
        });
      },
      { rootMargin: "120px 0px" }
    );

    animatedItems.forEach(function (item) {
      motionObserver.observe(item);
    });
  } else {
    animatedItems.forEach(function (item) {
      item.classList.add("is-motion-visible");
    });
  }

  document.addEventListener("visibilitychange", function () {
    root.classList.toggle("page-hidden", document.hidden);
  });

  year.textContent = new Date().getFullYear();

  window.addEventListener("beforeunload", function () {
    window.scrollTo(0, 0);
  });

  window.addEventListener("pageshow", function () {
    window.scrollTo(0, 0);
  });

  window.addEventListener("load", function () {
    window.requestAnimationFrame(function () {
      window.scrollTo(0, 0);
    });
  });
})();
