/* Fence FC | nav, active state, carousels, form validation */
(function () {
  "use strict";

  /* Mobile nav */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Active nav state from body[data-page] */
  var page = document.body.getAttribute("data-page");
  if (page) {
    var active = document.querySelector('.nav-links a[data-nav="' + page + '"]');
    if (active) active.classList.add("is-active");
  }

  /* Carousels */
  function initCarousel(root) {
    var track = root.querySelector(".carousel-track");
    var slides = root.querySelectorAll(".carousel-slide");
    var prevBtn = root.querySelector("[data-prev]");
    var nextBtn = root.querySelector("[data-next]");
    var dotsWrap = root.querySelector("[data-dots]");
    if (!track || !slides.length) return;

    var index = 0;

    function perView() {
      var base = parseInt(root.getAttribute("data-per-view"), 10) || 3;
      var w = window.innerWidth;
      if (base === 2) return w <= 900 ? 1 : 2;
      if (w <= 560) return 1;
      if (w <= 1100) return 2;
      return base;
    }

    function pageCount() {
      return Math.max(1, slides.length - perView() + 1);
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      for (var i = 0; i < pageCount(); i++) {
        (function (i) {
          var b = document.createElement("button");
          b.setAttribute("aria-label", "Go to slide " + (i + 1));
          b.addEventListener("click", function () { go(i); });
          dotsWrap.appendChild(b);
        })(i);
      }
    }

    function go(i) {
      var max = pageCount() - 1;
      index = Math.max(0, Math.min(i, max));
      var slideW = 100 / perView();
      track.style.transform = "translateX(-" + index * slideW + "%)";
      if (dotsWrap) {
        var dots = dotsWrap.querySelectorAll("button");
        for (var d = 0; d < dots.length; d++) {
          dots[d].classList.toggle("active", d === index);
        }
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { go(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(index + 1); });

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { buildDots(); go(index); }, 150);
    });

    buildDots();
    go(0);
  }

  var carousels = document.querySelectorAll("[data-carousel]");
  for (var c = 0; c < carousels.length; c++) initCarousel(carousels[c]);

  /* Form validation */
  var form = document.getElementById("estimateForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      var valid = true;
      var required = form.querySelectorAll("[required]");
      for (var i = 0; i < required.length; i++) {
        var field = required[i];
        if (!field.value.trim()) {
          field.classList.add("error");
          valid = false;
        } else {
          field.classList.remove("error");
        }
      }
      if (!valid) {
        e.preventDefault();
        var firstError = form.querySelector(".error");
        if (firstError) firstError.focus();
      }
    });
  }
})();
