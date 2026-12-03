// Simple Portfolio Scripts: Mobile Menu, Copy Buttons, Contact Form

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Copy to clipboard buttons on Contact page
  const copyButtons = document.querySelectorAll(".copy-btn");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      navigator.clipboard.writeText(value).then(() => {
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1500);
      });
    });
  });

  // Simple contact form submission feedback
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      if (!name) return;

      formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
      contactForm.reset();
    });
  }
});
