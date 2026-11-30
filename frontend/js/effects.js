/* ADAPTLY — visual effects (safe to load alongside script.js) */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Scroll progress bar */
  const bar = document.querySelector(".scroll-progress");
  if (bar) {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* Scroll reveal with stagger */
  const targets = document.querySelectorAll(
    ".section-heading, .process-heading, .process-item, .orbit-stage, .orbit-insight, " +
    ".features-intro, .feature-row, .start-copy, .start-panel"
  );
  if (reduce || !("IntersectionObserver" in window)) return;

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", (i % 3) * 0.1 + "s");
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  targets.forEach((el) => io.observe(el));

  /* Hero mouse parallax for floating chips */
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }
})();
