const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = Array.from(document.querySelectorAll(".nav-pill"));
const resourceCards = Array.from(document.querySelectorAll(".resource-card"));
const resourceDialog = document.getElementById("resourceDialog");
const resourceDialogPanel = document.getElementById("resourceDialogPanel");
const resourceDialogClose = document.getElementById("resourceDialogClose");
let lastFocusedTrigger = null;
const sections = navLinks
  .map((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    return target || null;
  })
  .filter(Boolean);

menuToggle?.addEventListener("click", () => {
  if (!mainNav) {
    return;
  }

  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!mainNav) {
      return;
    }

    if (window.innerWidth <= 980 && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });
});

const setActiveNav = (targetId) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${targetId}`;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

// Update active navigation state while scrolling through sections.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-40% 0px -45% 0px",
      threshold: 0.1,
    },
  );

  sections.forEach((section) => observer.observe(section));
}

const openResourceDialog = (trigger) => {
  if (!resourceDialog || !resourceDialogPanel) {
    return;
  }

  lastFocusedTrigger = trigger || document.activeElement;
  resourceDialog.hidden = false;
  document.body.classList.add("no-scroll");
  resourceDialogPanel.focus();
};

const closeResourceDialog = () => {
  if (!resourceDialog) {
    return;
  }

  resourceDialog.hidden = true;
  document.body.classList.remove("no-scroll");

  if (lastFocusedTrigger instanceof HTMLElement) {
    lastFocusedTrigger.focus();
  }
};

resourceCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    openResourceDialog(event.currentTarget);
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

  if (
    event.key === "Tab" &&
    resourceDialog &&
    resourceDialogPanel &&
    !resourceDialog.hidden
  ) {
    const focusable = resourceDialog.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );

    if (!focusable.length) {
      event.preventDefault();
      resourceDialogPanel.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
