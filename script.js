(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /**
   * 1. Live Denpasar WITA (Asia/Makassar, UTC+8) Clock
   */
  function updateDenpasarTime() {
    const timeEl = document.getElementById("denpasar-time");
    if (!timeEl) return;

    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      timeEl.textContent = "Denpasar - " + formatter.format(now) + " WITA";
    } catch (_err) {
      // Keep default text if Intl timezone is unavailable
    }
  }

  /**
   * 2. Mobile Navigation Drawer Toggle
   */
  function initMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggleBtn || !nav) return;

    function closeMenu() {
      toggleBtn.classList.remove("is-open");
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    toggleBtn.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
        closeMenu();
      }
    });
  }

  /**
   * 3. Active Navigation Highlight on Scroll
   */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    const sectionMap = new Map();
    navLinks.forEach(function (link) {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;
      const section = document.querySelector(targetId);
      if (section) {
        sectionMap.set(section, link);
      }
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeLink = sectionMap.get(entry.target);
          if (!activeLink) return;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link === activeLink);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sectionMap.forEach(function (_link, section) {
      observer.observe(section);
    });
  }

  /**
   * 4. Smooth Scroll Reveal for Sections and Cards
   */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateDenpasarTime();
    setInterval(updateDenpasarTime, 1000);
    initMobileNav();
    initScrollSpy();
    initScrollReveal();
  });
})();
