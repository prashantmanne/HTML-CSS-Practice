document.addEventListener("DOMContentLoaded", () => {
  const mobileBreakpoint = window.matchMedia("(max-width: 1000px)");
  const headers = document.querySelectorAll(".mh");

  headers.forEach((header, index) => {
    const nav = header.querySelector("nav");
    const menuButton = header.querySelector("button");

    if (!nav || !menuButton) {
      return;
    }

    const navId = nav.id || `site-menu-${index + 1}`;
    nav.id = navId;

    menuButton.type = "button";
    menuButton.setAttribute("aria-label", "Toggle navigation menu");
    menuButton.setAttribute("aria-controls", navId);
    menuButton.setAttribute("aria-expanded", "false");

    const closeMenu = () => {
      nav.classList.remove("is-active");
      menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-active");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    const handleBreakpointChange = (event) => {
      if (!event.matches) {
        closeMenu();
      }
    };

    if (typeof mobileBreakpoint.addEventListener === "function") {
      mobileBreakpoint.addEventListener("change", handleBreakpointChange);
    } else {
      mobileBreakpoint.addListener(handleBreakpointChange);
    }
  });
});
