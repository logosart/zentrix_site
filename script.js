(function () {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const year = document.querySelector("#year");
  const benefitItems = document.querySelectorAll(".benefit-item");
  const revealItems = document.querySelectorAll(".reveal");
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
      { rootMargin: "0px 0px -5% 0px", threshold: 0.01 }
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
})();
