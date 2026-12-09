/**
 * Theme Controller (User Story 5)
 * Toggles light/dark mode and saves user preference in localStorage.
 */

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "studentbuddy_theme";
  const toggleBtn = document.getElementById("theme-toggle");

  // Applies the given theme and updates button icon
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // Load saved theme or default to light
  const savedTheme = localStorage.getItem(STORAGE_KEY) || "light";
  applyTheme(savedTheme);

  // Toggle theme on button click
  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const nextTheme = current === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
});
