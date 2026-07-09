function renderNavbar(activePage) {
  const user = authService.getCurrentUser();
  const username = user ? user.username : "Guest";

  const links = [
    { key: "home", label: "Home", href: "dashboard.html" },
    { key: "exercises", label: "Exercises", href: "exercises.html" },
    { key: "programs", label: "Programs", href: "programs.html" },
    { key: "memoryhub", label: "Memory Hub", href: "memory-hub.html" }
  ];

  const linksHtml = links
    .map((link) => {
      const activeClass = activePage === link.key ? "active" : "";
      return `<a class="nav-link ${activeClass}" href="${link.href}">${link.label}</a>`;
    })
    .join("");

  const navHtml = `
    <nav class="navbar bb-navbar d-flex justify-content-between align-items-center">
      <a class="navbar-brand" href="/">BrainBuff</a>
      <div class="d-flex align-items-center">
        ${linksHtml}
        <span class="welcome-text">Welcome back! ${username}</span>
        <button class="btn btn-logout" id="bb-logout-btn">Logout</button>
      </div>
    </nav>
  `;

  document.getElementById("bb-navbar").innerHTML = navHtml;

  document.getElementById("bb-logout-btn").addEventListener("click", () => {
    authService.logout();
  });
}
