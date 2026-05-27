(function () {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  window.scrollTo(0, 0);

  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const year = document.querySelector("#year");
  const benefitItems = document.querySelectorAll(".benefit-item");
  const revealTargets = document.querySelectorAll(".reveal, .card, .benefit-item, .steps article, .contact-section");
  const revealItems = Array.from(revealTargets);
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
