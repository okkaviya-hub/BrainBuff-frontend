function showErrorBanner(message) {
  const container = document.getElementById("bb-error-banner");
  if (!container) return;

  container.innerHTML = `
    <div class="bb-error-banner">
      ${message}
      <span style="cursor:pointer; float:right; margin-right: 1rem;" onclick="clearErrorBanner()">&times;</span>
    </div>
  `;
}

function clearErrorBanner() {
  const container = document.getElementById("bb-error-banner");
  if (container) container.innerHTML = "";
}

// Extracts a readable message from an Axios error object
function extractErrorMessage(error) {
  if (error.response && error.response.data) {
    if (typeof error.response.data === "string") return error.response.data;
    if (error.response.data.message) return error.response.data.message;
    if (error.response.data.error) return error.response.data.error;
  }
  return error.message || "Something went wrong. Please try again.";
}


/* ================= components/NotificationStack.js =================*/

function showToast(message, type = "success", duration = 3000) {
  const stack = document.getElementById("bb-toast-stack");
  if (!stack) return;

  const toastId = "toast-" + Date.now();
  const bgClass = type === "success" ? "bg-success" : type === "error" ? "bg-danger" : "bg-warning";

  const toastHtml = `
    <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0 show" role="alert">
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="document.getElementById('${toastId}').remove()"></button>
      </div>
    </div>
  `;

  stack.insertAdjacentHTML("beforeend", toastHtml);

  setTimeout(() => {
    const el = document.getElementById(toastId);
    if (el) el.remove();
  }, duration);
}
