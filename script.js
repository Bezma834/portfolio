const currentPage = document.body.dataset.page;
const navLinks = document.querySelectorAll(".nav a");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const profileImage = document.getElementById("profile-image");
const roleRotator = document.getElementById("role-rotator");
const focusTabs = document.querySelectorAll(".focus-tab");
const focusPanels = document.querySelectorAll(".focus-panel");

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (href && currentPage && href.includes(`${currentPage}.html`)) {
    link.classList.add("active");
  }
  if (currentPage === "home" && href === "index.html") {
    link.classList.add("active");
  }
});

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (profileImage) {
  const personalPhoto = new Image();
  personalPhoto.src = "assets/profile.jpg";

  personalPhoto.onload = () => {
    profileImage.src = personalPhoto.src;
    profileImage.alt = "Portrait of Bezawit Tenaw";
  };
}

if (roleRotator) {
  const roles = [
    "Future web developer",
    "Creative problem solver",
    "Student with big goals",
  ];
  let roleIndex = 0;

  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleRotator.textContent = roles[roleIndex];
  }, 2200);
}

if (focusTabs.length && focusPanels.length) {
  focusTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.focus;

      focusTabs.forEach((item) => item.classList.remove("active"));
      focusPanels.forEach((panel) => panel.classList.remove("active"));

      tab.classList.add("active");

      const nextPanel = document.querySelector(`[data-panel="${target}"]`);
      if (nextPanel) {
        nextPanel.classList.add("active");
      }
    });
  });
}
