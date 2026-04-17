export const $ = <T extends Element>(sel: string) =>
  document.querySelector<T>(sel)!;

export function setStatus(
  bar: HTMLElement,
  text: HTMLElement,
  message: string,
  progress: number
) {
  text.textContent = message;
  bar.style.width = `${progress}%`;
}

export function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (saved === "dark" || (!saved && prefersDark)) {
    document.documentElement.classList.add("dark");
  }
}

export function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}
