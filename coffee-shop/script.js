let hamburger = document.getElementById("hamburger");
let nav_menu = document.getElementById("nav-menu");
hamburger.addEventListener("click", (e) => {
  nav_menu.classList.toggle("hidden");
  nav_menu.classList.toggle("flex");
});

// Scroll reveal: toggling the same opacity/translate utilities used in the class list
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.remove("opacity-0", "translate-y-6");
        e.target.classList.add("opacity-100", "translate-y-0");
      }
    }),
  { threshold: 0.15 },
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Tab filter: toggling real Tailwind classes instead of a custom .active class
const ACTIVE_CLASSES = ["bg-copper", "text-roast"];
const tabs = document.querySelectorAll(".tab-btn");
const items = document.querySelectorAll(".bean_item");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove(...ACTIVE_CLASSES));
    tab.classList.add(...ACTIVE_CLASSES);
    const target = tab.dataset.tab;
    items.forEach((item) => {
      const matches = target === "all" || item.classList.contains(target);
      item.classList.toggle("hidden", !matches);
      item.classList.toggle("flex", matches);
    });
  });
});

new Swiper(".swiper", {
  speed: 500,
  spaceBetween: 24,
  autoplay: { delay: 3500, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

const scrollUp = document.getElementById("scroll-up");
window.addEventListener("scroll", () => {
  scrollUp.classList.toggle("hidden", window.scrollY < 400);
});

