(() => {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }),
    );
  }
  const copy = document.getElementById("copyEmail");
  const status = document.getElementById("copyStatus");
  if (copy && status)
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.email);
        status.textContent = "Email copied to clipboard.";
        copy.textContent = "Copied ✓";
      } catch {
        status.textContent = `Copy unavailable. Email: ${copy.dataset.email}`;
      }
    });
  const links = [...document.querySelectorAll('#navLinks a[href^="#"]')];
  const targets = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && targets.length) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            links.forEach((a) =>
              a.classList.toggle("active", a.hash === `#${entry.target.id}`),
            );
        }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
  }
})();
