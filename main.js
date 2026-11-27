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
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

const nav = document.querySelector(".nav");
window.addEventListener(
  "scroll",
  () => {
    if (!nav) return;
    const scrolled = window.scrollY > 12;
    nav.style.backdropFilter = scrolled ? "blur(10px)" : "blur(0px)";
    nav.style.background = scrolled
      ? "rgba(6, 16, 24, 0.86)"
      : "linear-gradient(to bottom, rgba(6, 16, 24, 0.92), rgba(6, 16, 24, 0))";
  },
  { passive: true },
);
