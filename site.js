// Small touches for the Bloco Games site; every page works without this file.
document.documentElement.classList.add("js");

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fade sections in as they scroll into view.
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          seen.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  reveals.forEach((el) => seen.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

// The floating logo on the home page: the blocks drift apart and fade as you scroll past the first screen.
const logo = document.querySelector(".float-logo");
if (logo && !reduceMotion) {
  let queued = false;
  const update = () => {
    queued = false;
    const p = Math.min(scrollY / innerHeight, 1.2);
    logo.style.setProperty("--spread", `${p * 90}%`);
    logo.style.opacity = String(Math.max(0.14, 1 - p * 0.9));
  };
  addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
