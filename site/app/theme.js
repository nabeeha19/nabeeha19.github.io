// Day and night, shared by the toggle and the live hero. Whoever sets the
// theme announces it ("themechange"); the colours crossfade in CSS.

export const currentTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function applyTheme(next, { save = false } = {}) {
  const root = document.documentElement;
  if (save) {
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }
  if (root.dataset.theme === next) return;
  root.dataset.theme = next;
  window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
}
