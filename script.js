(() => {
  const root = document.documentElement;
  root.classList.remove("no-js");

  // Theme: remember the user's choice, otherwise follow the OS preference.
  const stored = localStorage.getItem("theme");
  if (stored) root.dataset.theme = stored;
  else if (window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // Mobile menu
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Typing effect in the hero headline
  const typed = document.getElementById("typed");
  const phrases = [
    "production RAG systems",
    "LLM-powered chatbots",
    "document-AI pipelines",
    "Copilot agents with guardrails",
    "GenAI on Azure OpenAI",
  ];
  if (!reduceMotion) {
    let p = 0, i = phrases[0].length, deleting = true;
    const tick = () => {
      const word = phrases[p];
      typed.textContent = word.slice(0, i);
      if (deleting) {
        i--;
        if (i < 0) { deleting = false; p = (p + 1) % phrases.length; i = 0; }
      } else {
        i++;
        if (i > phrases[p].length) { deleting = true; return setTimeout(tick, 1800); }
      }
      setTimeout(tick, deleting ? 35 : 70);
    };
    setTimeout(tick, 2200);
  }

  // Count-up numbers
  const countUp = (el) => {
    const target = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = target; return; }
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveal-on-scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Highlight the nav link for the section in view
  const navMap = new Map([...links.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const link = navMap.get(e.target.id);
      if (link && e.isIntersecting) {
        navMap.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  // Copy email
  const copyBtn = document.getElementById("copyEmail");
  const copyLabel = document.getElementById("copyLabel");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyLabel.textContent = "✓ copied";
    } catch {
      copyLabel.textContent = "select & copy";
    }
    setTimeout(() => (copyLabel.textContent = "⧉ copy"), 2000);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
