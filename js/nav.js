/* ============================================
   Journey to the West - Navigation Interaction Script
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".mobile-sidebar");
  const overlay = document.querySelector(".mobile-overlay");

  if (!hamburger || !sidebar || !overlay) return;

  function openSidebar() {
    sidebar.classList.add("show");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeSidebar() {
    sidebar.classList.remove("show");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  hamburger.addEventListener("click", () => {
    if (sidebar.classList.contains("show")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  overlay.addEventListener("click", closeSidebar);

  // Close sidebar when a link is clicked
  sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });

  // Close on ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });

  // Chapter card click to expand/collapse
  document.querySelectorAll(".chapter-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      // Ignore clicks on links or buttons
      if (e.target.closest("a, button")) return;
      item.classList.toggle("expanded");
    });
  });
});
