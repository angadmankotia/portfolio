document.addEventListener("DOMContentLoaded", () => {
  const toggleHeaders = document.querySelectorAll(".toggle-header");

  toggleHeaders.forEach(header => {
    const targetId = header.getAttribute("data-target");
    const content = document.getElementById(targetId);

    if (!content) return; // Prevent error if content section doesn't exist

    const toggleSection = () => {
      const isOpen = content.classList.contains("open");

      // Close all other sections
      document.querySelectorAll(".content").forEach(otherContent => {
        if (otherContent !== content) {
          otherContent.classList.remove("open");
          const otherHeader = document.querySelector(`.toggle-header[data-target="${otherContent.id}"]`);
          if (otherHeader) {
            otherHeader.classList.remove("open");
            otherHeader.setAttribute("aria-expanded", "false");
          }
        }
      });

      // Toggle clicked section
      content.classList.toggle("open", !isOpen);
      header.classList.toggle("open", !isOpen);
      header.setAttribute("aria-expanded", String(!isOpen));

      // Optional click animation
      header.classList.remove("clicked");
      void header.offsetWidth; // trigger reflow
      header.classList.add("clicked");

      // Scroll to opened section
      if (!isOpen) {
        header.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    header.addEventListener("click", toggleSection);
    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleSection();
      }
    });
  });

  // 🌙 Theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
  }

  // ⬆️ Scroll to top
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      scrollTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
