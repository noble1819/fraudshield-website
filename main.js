document.documentElement.classList.add("js-ready");

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
  );

  reveals.forEach((el) => observer.observe(el));

  // Safety: never leave content stuck invisible
  window.setTimeout(() => {
    reveals.forEach((el) => el.classList.add("in"));
  }, 2500);
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

const nav = document.querySelector(".nav");
window.addEventListener(
  "scroll",
  () => {
    if (!nav) return;
    const scrolled = window.scrollY > 12;
    const risk = document.body.dataset.mode === "risk";
    nav.style.backdropFilter = scrolled ? "blur(10px)" : "blur(0px)";
    nav.style.background = scrolled
      ? risk
        ? "rgba(28, 10, 8, 0.9)"
        : "rgba(6, 16, 24, 0.86)"
      : risk
        ? "linear-gradient(to bottom, rgba(28, 10, 8, 0.92), rgba(6, 16, 24, 0))"
        : "linear-gradient(to bottom, rgba(6, 16, 24, 0.92), rgba(6, 16, 24, 0))";
  },
  { passive: true },
);

const COPY = {
  clear: {
    headline: "You are covered.",
    lede: "Protection is on. Fraud calls and scam texts are filtered against your rules and community intel.",
    appTitle: "You are covered",
    appSub: "Fraud calls and scam texts are filtered against your rules.",
    appStatus: "LIVE SHIELD",
    appBtn: "Pause protection",
    appHint: "Demo mode uses your live settings and blocklist.",
    statToday: "12",
    statCalls: "8",
    statSms: "4",
  },
  risk: {
    headline: "You may go under threat.",
    lede: "Protection is stopped. Scam calls and messages can reach you again until the shield is back on.",
    appTitle: "Protection stopped",
    appSub: "Shield is off. Scam calls and messages can reach you again.",
    appStatus: "STOPPED · AT RISK",
    appBtn: "Enable protection",
    appHint: "Turn protection back on to resume blocking.",
    statToday: "0",
    statCalls: "0",
    statSms: "0",
  },
};

function setMode(mode) {
  const next = mode === "risk" ? "risk" : "clear";
  document.body.dataset.mode = next;

  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    const active = btn.getAttribute("data-mode-btn") === next;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const copy = COPY[next];
  document.querySelectorAll("[data-copy]").forEach((el) => {
    const key = el.getAttribute("data-copy");
    if (key && copy[key] != null) el.textContent = copy[key];
  });

  document.querySelectorAll("[data-copy-show]").forEach((el) => {
    const show = el.getAttribute("data-copy-show") === next;
    el.hidden = !show;
  });

  window.dispatchEvent(new Event("scroll"));
}

document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setMode(btn.getAttribute("data-mode-btn"));
  });
});

document.querySelectorAll("[data-sync-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const current = document.body.dataset.mode === "risk" ? "risk" : "clear";
    setMode(current === "risk" ? "clear" : "risk");
  });
});

setMode("clear");
