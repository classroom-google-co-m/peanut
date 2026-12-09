const form = document.getElementById("search");
const input = document.getElementById("q");
const status = document.getElementById("status");

function toTarget(text) {
  const q = text.trim();
  if (!q) return null;
  if (/^https?:\/\//i.test(q)) return q;
  if (!/\s/.test(q) && /^[\w-]+(\.[\w-]+)+([\/?#].*)?$/.test(q)) return "https://" + q;
  return "https://www.google.com/search?q=" + encodeURIComponent(q);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "";
  const target = toTarget(input.value);
  if (!target) return;
  if (!window.PEANUT_PROXY || window.PEANUT_PROXY.includes("yourdomain.com")) {
    status.textContent = "Set your proxy address in config.js first.";
    return;
  }
  const go = new URL(window.PEANUT_PROXY);
  go.searchParams.set("url", target);
  window.location.href = go.href;
});
