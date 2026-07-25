document.addEventListener("DOMContentLoaded", () => {
  /* ---- remove page-load slat overlay ---- */
  const loader = document.getElementById("slatLoader");
  if (loader) {
    setTimeout(() => {
      loader.style.display = "none";
    }, 900);
  }

  /* ---- sticky header shadow on scroll ---- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- mobile nav toggle ---- */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---- active nav link on scroll ---- */
  const sections = document.querySelectorAll("main section[id], main[id]");
  const navLinks = document.querySelectorAll("[data-nav]");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.style.color =
              a.getAttribute("href") === `#${id}` ? "var(--clay)" : "";
          });
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  sections.forEach((s) => spy.observe(s));

  /* ---- scroll reveal for cards/sections ---- */
  const revealTargets = document.querySelectorAll(
    ".service-card, .testimonial-card, .why-item, .process-step, .stat-block, .gallery-grid img",
  );
  revealTargets.forEach((el) => el.setAttribute("data-reveal", ""));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

  /* ---- contact form (demo submit, no backend) ---- */
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fname").value.trim();
    const phone = document.getElementById("fphone").value.trim();
    const phoneOk = /^[6-9]\d{9}$/.test(phone);

    if (!name || !phoneOk) {
      formNote.style.color = "var(--clay)";
      formNote.textContent = phoneOk
        ? "Please enter your name."
        : "Please enter a valid 10-digit mobile number.";
      return;
    }

    formNote.style.color = "var(--forest)";
    formNote.textContent = `Thanks ${name}! We'll call you back within 2 hours.`;
    form.reset();
  });

  /* ---- footer subscribe (demo submit) ---- */
  const subscribeForm = document.getElementById("subscribeForm");
  subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = subscribeForm.querySelector("input");
    if (input.value.trim()) {
      input.value = "";
      input.placeholder = "Subscribed! ✓";
    }
  });

  /* ---- footer year ---- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
// hero
const slider = document.querySelector("#heroSlider");

new bootstrap.Carousel(slider, {
  interval: 5000,
  ride: "carousel",
  pause: false,
  wrap: true,
  touch: true,
});
