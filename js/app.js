/**
 * Application Entry & Navigation Controller
 * Manages tab switching between application sections.
 */

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = {
    tips: document.getElementById("tips-section"),
    todo: document.getElementById("todo-section"),
    pomodoro: document.getElementById("pomodoro-section"),
    relaxation: document.getElementById("relaxation-section")
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      // Update active nav link styling
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      const targetTab = link.getAttribute("data-tab");

      // Show selected section and hide others
      Object.entries(sections).forEach(([key, section]) => {
        if (section) {
          section.style.display = key === targetTab ? "block" : "none";
        }
      });
    });
  });
});
