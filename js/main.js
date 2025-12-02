(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    setupSmoothScroll();
    setupNavToggle();
    setupScrollReveal();
    setupEmailReveal();
    setupContactForm();
    updateYear();
  });

  function setupSmoothScroll() {
    var links = document.querySelectorAll(".js-scroll-link[href^='#']");
    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        var targetId = link.getAttribute("href");
        var target = document.querySelector(targetId);
        if (!target) {
          return;
        }
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        var header = document.querySelector(".site-header");
        if (header && header.classList.contains("site-header--nav-open")) {
          header.classList.remove("site-header--nav-open");
          var toggle = document.querySelector(".nav-toggle");
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
          }
        }
      });
    });
  }

  function setupNavToggle() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (!header || !toggle) {
      return;
    }

    toggle.addEventListener("click", function () {
      var isOpen = header.classList.toggle("site-header--nav-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  function setupScrollReveal() {
    var revealItems = document.querySelectorAll(".js-scroll-reveal");
    if (!revealItems.length) {
      return;
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.18
      });

      revealItems.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }
  }

  function setupEmailReveal() {
    var button = document.getElementById("reveal-email-btn");
    var output = document.getElementById("email-output");
    if (!button || !output) {
      return;
    }

    button.addEventListener("click", function () {
      if (output.dataset.revealed === "true") {
        return;
      }

      var localPart = "juddcellis";
      var domainPart = "gmail.com";
      var email = localPart + "@" + domainPart;

      var link = document.createElement("a");
      link.href = "mailto:" + email;
      link.textContent = email;

      output.innerHTML = "";
      output.appendChild(link);
      output.dataset.revealed = "true";

      button.setAttribute("aria-disabled", "true");
      button.classList.add("btn--secondary-disabled");
    });
  }

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    if (!form || !status) {
      return;
    }

    form.addEventListener("submit", function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        form.reportValidity();
        status.textContent = "";
        return;
      }

      event.preventDefault();

      status.textContent = "Thank you. Your details look ready to send. This form is set up for local preview and does not yet send messages.";
      form.reset();
    });
  }

  function updateYear() {
    var yearSpan = document.getElementById("year");
    if (!yearSpan) {
      return;
    }
    var year = new Date().getFullYear();
    yearSpan.textContent = String(year);
  }
})();