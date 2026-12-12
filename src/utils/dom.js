export const $ = (selector, root=document) => root.querySelector(selector);
export const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
export function escapeHtml(value="") {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}
export function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}
export function isTouchDevice() {
  return window.matchMedia?.("(hover: none), (pointer: coarse)").matches ?? true;
}
export function getSavedTheme() {
  try { return localStorage.getItem("raviteja-theme") === "light" ? "light" : "dark"; }
  catch { return "dark"; }
}
export function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("raviteja-theme", next); } catch {}
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = next === "light" ? "#f5f3ee" : "#0b0c0f";
  return next;
}
export async function copyText(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value); return true;
    }
    const input = document.createElement("textarea");
    input.value = value; input.style.position="fixed"; input.style.opacity="0";
    document.body.append(input); input.select();
    const ok=document.execCommand("copy"); input.remove(); return ok;
  } catch { return false; }
}
export function toast(message) {
  const region=$("#toast-region"); if(!region) return;
  const node=document.createElement("div"); node.className="toast"; node.textContent=message;
  region.append(node); requestAnimationFrame(()=>node.classList.add("is-visible"));
  setTimeout(()=>{node.classList.remove("is-visible");setTimeout(()=>node.remove(),300);},2200);
}
