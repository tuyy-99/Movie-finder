import { useCallback } from "react";

export const useToast = () => {
  const toast = useCallback(({ title = "", description = "" }) => {
    const container = document.getElementById("app-toaster");
    if (!container) return;
    const el = document.createElement("div");
    el.style.background = "#101017";
    el.style.color = "white";
    el.style.padding = "10px 12px";
    el.style.borderRadius = "8px";
    el.style.marginTop = "8px";
    el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.6)";
    el.innerHTML = `<strong>${title}</strong><div style="opacity:.85">${
      description || ""
    }</div>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
    }, 2200);
    setTimeout(() => el.remove(), 2600);
  }, []);
  return { toast };
};
export default useToast;
