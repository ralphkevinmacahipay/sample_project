const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = Array.from(document.querySelectorAll(".nav-pill"));
const resourceCards = Array.from(document.querySelectorAll(".resource-card"));
const resourceDialog = document.getElementById("resourceDialog");
const resourceDialogClose = document.getElementById("resourceDialogClose");
const sections = navLinks
  .map((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    return target || null;
  })
  .filter(Boolean);

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 980 && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// Update active navigation state while scrolling through sections.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const matchingLink = navLinks.find(
        (link) => link.getAttribute("href") === `#${entry.target.id}`,
      );

      if (matchingLink) {
        navLinks.forEach((link) => link.classList.remove("active"));
        matchingLink.classList.add("active");
      }
    });
  },
  {
    rootMargin: "-40% 0px -45% 0px",
    threshold: 0.1,
  },
);

sections.forEach((section) => observer.observe(section));

const openResourceDialog = () => {
  if (!resourceDialog) {
    return;
  }

  resourceDialog.hidden = false;
  resourceDialogClose?.focus();
};

const closeResourceDialog = () => {
  if (!resourceDialog) {
    return;
  }

  resourceDialog.hidden = true;
};

resourceCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openResourceDialog();
  });
});

resourceDialogClose?.addEventListener("click", closeResourceDialog);

resourceDialog?.addEventListener("click", (event) => {
  if (event.target === resourceDialog) {
    closeResourceDialog();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && resourceDialog && !resourceDialog.hidden) {
    closeResourceDialog();
  }
});
