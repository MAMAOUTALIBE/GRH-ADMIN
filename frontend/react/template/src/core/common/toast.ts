const TOAST_CONTAINER_ID = "core-toast-container";

const ensureContainer = () => {
  let node = document.getElementById(TOAST_CONTAINER_ID);
  if (!node) {
    node = document.createElement("div");
    node.id = TOAST_CONTAINER_ID;
    node.className = "toast-container position-fixed top-0 end-0 p-3";
    document.body.appendChild(node);
  }
  return node;
};

export const showToast = (message: string, variant: "success" | "danger" | "info" = "success") => {
  const container = ensureContainer();
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${variant} border-0 show mb-2`;
  toast.role = "alert";
  toast.setAttribute("aria-live", "assertive");
  toast.setAttribute("aria-atomic", "true");

  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body flex-grow-1">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Close"></button>
    </div>
  `;

  const close = () => {
    toast.remove();
  };

  toast.querySelector(".btn-close")?.addEventListener("click", close);
  container.appendChild(toast);

  setTimeout(() => {
    close();
  }, 4000);
};
