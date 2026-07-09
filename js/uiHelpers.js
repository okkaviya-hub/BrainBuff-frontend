/* ================= components/common/CapacityBar.js =================*/

function capacityBarHtml(percentage) {
  let colorClass = "bb-capacity-green";
  if (percentage < 40) {
    colorClass = "bb-capacity-red";
  } else if (percentage < 70) {
    colorClass = "bb-capacity-amber";
  }

  return `
    <div class="bb-capacity-bar">
      <div class="bb-capacity-bar-fill ${colorClass}" style="width:${percentage}%;"></div>
    </div>
  `;
}


/* ================= components/common/EmptyState.js =================*/

function emptyStateHtml(message, iconClass = "bi-inbox") {
  return `
    <div class="bb-empty-state">
      <i class="bi ${iconClass}"></i>
      <p>${message}</p>
    </div>
  `;
}


/* ================= components/common/SearchFilterBar.js =================*/

function searchFilterBarHtml(searchInputId, filterSelectId, categories = []) {
  const options = categories
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");

  return `
    <div class="d-flex gap-2 mb-3">
      <input type="text" class="form-control" id="${searchInputId}" placeholder="Search...">
      <select class="form-select" id="${filterSelectId}" style="max-width: 200px;">
        <option value="">All Categories</option>
        ${options}
      </select>
    </div>
  `;
}
