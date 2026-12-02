const container = document.querySelector("#toastContainer");

function showToast(message, type = "info", duration = 3000) {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="dismissToast(this)">&times;</button>
    </div>
    <div class="toast-progress">
      <div class="toast-progress-bar" style="--duration: ${duration}ms"></div>
    </div>
    `;

  container.appendChild(toast);
  setTimeout(() => {
    dismissToast(toast.querySelector(".toast-close"));
  }, duration);
}

function dismissToast(btn) {
  const toast = btn.closest(".toast");
  toast.classList.add("toast-exit");
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

const message = container.dataset.msg;

if (message) {
  showToast(message, "error");
}
