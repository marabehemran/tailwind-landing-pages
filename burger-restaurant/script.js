const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navClsoe = document.getElementById("nav-clsoe");
const nav_link = document.querySelectorAll(".nav_link");

hamburger.addEventListener("click", () => {
  navMenu.classList.remove("hidden");
});
navClsoe.addEventListener("click", () => {
  navMenu.classList.add("hidden");
});

nav_link.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.add("hidden");
  });
});

const tabs = document.querySelectorAll(".tabs_wrap ul li");
const all = document.querySelectorAll(".item_wrap");
const food = document.querySelectorAll(".food");
const snack = document.querySelectorAll(".snack");
const beverage = document.querySelectorAll(".beverage");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((tab) => {
      tab.classList.remove("active");
    });
    tab.classList.add("active");

    all.forEach((item) => {
      item.style.display = "none";
    });
    const tabVal = tab.getAttribute("data-tabs");
    if (tabVal == "Food") {
      food.forEach((item) => {
        item.style.display = "block";
      });
    } else if (tabVal == "Snack") {
      snack.forEach((item) => {
        item.style.display = "block";
      });
    } else if (tabVal == "Beverage") {
      beverage.forEach((item) => {
        item.style.display = "block";
      });
    } else {
      all.forEach((item) => {
        item.style.display = "block";
      });
    }
  });
});

const scrollUp = () => {
  const scrollUpBtn = document.getElementById("scroll-up");
  if (this.scrollY >= 250) {
    scrollUpBtn.classList.remove("-bottom-1/2");
    scrollUpBtn.classList.add("bottom-4");
  } else {
    scrollUpBtn.classList.add("-bottom-1/2");
    scrollUpBtn.classList.remove("bottom-4");
  }
};
window.addEventListener("scroll", scrollUp);

const scrollHeader = () => {
  const header = document.getElementById("header");
  if (this.scrollY >= 50) {
    header.classList.add("border-b", "border-secondary");
  } else {
    header.classList.remove("border-b", "border-secondary");
  }
};
window.addEventListener("scroll", scrollHeader);

const html = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("mode") === "dark") {
  darkMode();
} else {
  lightMode();
}

themeBtn.addEventListener("click", () => {
  if (localStorage.getItem("mode") === "light") {
    darkMode();
  } else {
    lightMode();
  }
});

function darkMode() {
  html.classList.add("dark");
  themeBtn.classList.replace("ri-moon-line", "ri-sun-line");
  localStorage.setItem("mode", "dark");
}

function lightMode() {
  html.classList.remove("dark");
  themeBtn.classList.replace("ri-sun-line", "ri-moon-line");
  localStorage.setItem("mode", "light");
}
const activeLink = () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav_link");

  let current = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;

    if (window.scrollY >= sectionTop - 60) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((item) => {
    item.classList.remove("text-secondary");

    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("text-secondary");
    }
  });
};

window.addEventListener("scroll", activeLink);

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 400,
});

sr.reveal(".home_image");

sr.reveal(".home_content",{origin:"bottom"});

sr.reveal(".category_card",{interval:300})

sr.reveal(".promo_card-1",{origin:"left"});
sr.reveal(".promo_card-2",{origin:"right"});

sr.reveal(".about_img",{origin:"bottom"});
sr.reveal(".about_content",{origin:"top"});

sr.reveal(".menu_items",{origin:"left"});

sr.reveal(".customer_review",{origin:"right"});

sr.reveal(".Contact",{origin:"left"});

sr.reveal(".footer");




