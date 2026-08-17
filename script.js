const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.classList.toggle("active", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (event) => {
  if (!mobileNav.contains(event.target) && !menuButton.contains(event.target)) {
    mobileNav.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const dots = [...document.querySelectorAll(".slider-controls .dot")];
let activeSlide = 0;

function setActiveSlide(index) {
  activeSlide = (index + dots.length) % dots.length;
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeSlide);
  });

  const portrait = document.querySelector(".portrait-frame img");
  portrait.style.objectPosition = `${50 + activeSlide * 3}% ${12 + activeSlide * 4}%`;
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => setActiveSlide(index));
});

const [previousButton, nextButton] = document.querySelectorAll(".slider-controls .arrow");
previousButton.addEventListener("click", () => setActiveSlide(activeSlide - 1));
nextButton.addEventListener("click", () => setActiveSlide(activeSlide + 1));

const videoCard = document.querySelector(".video-card");
const videoButtons = document.querySelectorAll(".video-play, .control-play");

videoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isPlaying = videoCard.classList.toggle("playing");
    videoButtons.forEach((videoButton) => {
      videoButton.setAttribute("aria-label", isPlaying ? "일시정지" : "재생");
    });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 90, 270)}ms`;
  revealObserver.observe(element);
});

if (window.lucide) {
  window.lucide.createIcons();
}
