/* =========================================================
   EduPravesh site script
   ========================================================= */

// ---- Settings: replace with the real WhatsApp number ----
// Country code + number, digits only, no "+" or spaces. Example: "919876543210"
const WHATSAPP_NUMBER = "WHATSAPP_NUMBER";

(function () {
  "use strict";

  const waNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const waLink = (msg) =>
    "https://wa.me/" + waNumber + (msg ? "?text=" + encodeURIComponent(msg) : "");

  // ---- WhatsApp links ----
  document.querySelectorAll(".js-wa").forEach((el) => {
    el.href = waLink(el.dataset.msg || "");
  });

  // ---- Footer year ----
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---- Navbar: shadow on scroll ----
  const navbar = document.querySelector(".navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Mobile menu ----
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });

  // ---- Fade-in on scroll ----
  const faders = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    faders.forEach((el) => io.observe(el));
  } else {
    faders.forEach((el) => el.classList.add("visible"));
  }

  // ---- FAQ accordion ----
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  // ---- Contact form → WhatsApp ----
  const form = document.getElementById("contact-form");
  if (form) {
    const showError = (input, msg) => {
      const err = document.getElementById(input.id + "-err");
      err.textContent = msg;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) input.setAttribute("aria-describedby", err.id);
      else input.removeAttribute("aria-describedby");
      return !msg;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name;
      const phone = form.elements.phone;
      const course = form.elements.course;
      const message = form.elements.message;

      const digits = phone.value.replace(/\D/g, "");
      const checks = [
        showError(name, name.value.trim().length < 2 ? "Please enter your name." : ""),
        showError(phone, digits.length < 10 || digits.length > 13 ? "Please enter a valid phone number." : ""),
        showError(course, course.value ? "" : "Please choose a course."),
      ];
      if (checks.includes(false)) {
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }

      const text =
        "Hi EduPravesh, I'd like to book a free counselling session.\n\n" +
        "Name: " + name.value.trim() + "\n" +
        "Phone: " + phone.value.trim() + "\n" +
        "Course: " + course.value +
        (message.value.trim() ? "\nMessage: " + message.value.trim() : "");

      window.open(waLink(text), "_blank", "noopener");
    });
  }
})();
