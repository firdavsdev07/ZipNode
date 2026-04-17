import "./css/style.css";
import { compressStream, downloadBlob, formatSize } from "./js/compress";
import { $, setStatus, initTheme, toggleTheme } from "./js/ui";

initTheme();

const form = $<HTMLFormElement>("#form-compress");
const fileInput = $<HTMLInputElement>("#fileInput");
const fileLabel = $<HTMLSpanElement>("#file-name");
const labelText = $<HTMLSpanElement>("#label-text");
const submitBtn = $<HTMLButtonElement>("#submit-btn");
const statusWrap = $<HTMLDivElement>("#status-wrap");
const statusBar = $<HTMLDivElement>("#status-bar");
const statusText = $<HTMLParagraphElement>("#status");
const themeBtn = $<HTMLButtonElement>("#theme-btn");

themeBtn.addEventListener("click", toggleTheme);

fileInput.addEventListener("change", () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  labelText.classList.add("hidden");
  fileLabel.textContent = `${file.name} (${formatSize(file.size)})`;
  fileLabel.classList.remove("hidden");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const file = fileInput.files?.[0];
  if (!file) return;

  submitBtn.disabled = true;
  statusWrap.classList.remove("hidden");
  setStatus(statusBar, statusText, "Compressing...", 10);

  try {
    const blob = await compressStream(file, (p) => {
      setStatus(
        statusBar,
        statusText,
        `Compressing... ${Math.round(p * 100)}%`,
        10 + p * 85,
      );
    });

    setStatus(statusBar, statusText, "Done!", 100);
    downloadBlob(blob, `${file.name}.zip`);

    setTimeout(() => {
      submitBtn.disabled = false;
      statusWrap.classList.add("hidden");
    }, 1500);
  } catch {
    setStatus(statusBar, statusText, "Something went wrong.", 100);
    submitBtn.disabled = false;
  }
});
