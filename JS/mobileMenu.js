// ===== Mobile Menu Toggle Functionality =====

// Add mobile menu toggle button to the page
function initMobileMenu() {
  // Create mobile menu toggle button if it doesn't exist
  if (!document.querySelector(".mobile-menu-toggle")) {
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "mobile-menu-toggle";
    toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    toggleBtn.setAttribute("aria-label", "Toggle Navigation Menu");
    document.body.insertBefore(toggleBtn, document.body.firstChild);

    // Toggle sidebar on button click
    toggleBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const sidebar = document.querySelector(".sidebar");
      sidebar.classList.toggle("show");

      // Change icon based on state
      const icon = this.querySelector("i");
      if (sidebar.classList.contains("show")) {
        icon.className = "fa-solid fa-times";
      } else {
        icon.className = "fa-solid fa-bars";
      }
    });
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener("click", function (e) {
    const sidebar = document.querySelector(".sidebar");
    const toggleBtn = document.querySelector(".mobile-menu-toggle");

    if (window.innerWidth <= 992) {
      if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
        if (sidebar.classList.contains("show")) {
          sidebar.classList.remove("show");
          toggleBtn.querySelector("i").className = "fa-solid fa-bars";
        }
      }
    }
  });

  // Close sidebar when clicking on a nav link on mobile
  const navLinks = document.querySelectorAll(".sidebar .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 992) {
        const sidebar = document.querySelector(".sidebar");
        const toggleBtn = document.querySelector(".mobile-menu-toggle");

        sidebar.classList.remove("show");
        if (toggleBtn) {
          toggleBtn.querySelector("i").className = "fa-solid fa-bars";
        }
      }
    });
  });

  // Handle window resize
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      const sidebar = document.querySelector(".sidebar");
      const toggleBtn = document.querySelector(".mobile-menu-toggle");

      // If screen becomes larger than 992px, remove show class
      if (window.innerWidth > 992) {
        sidebar.classList.remove("show");
        if (toggleBtn) {
          toggleBtn.querySelector("i").className = "fa-solid fa-bars";
        }
      }
    }, 250);
  });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", initMobileMenu);

// If the page is already loaded
if (
  document.readyState === "complete" ||
  document.readyState === "interactive"
) {
  initMobileMenu();
}
