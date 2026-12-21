
(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function say(form, text, ok) {
    var m = form.querySelector(".form-msg");
    m.textContent = text;
    m.className = "form-msg " + (ok ? "ok" : "err");
  }

  document.querySelectorAll(".news-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = form.querySelector("input").value.trim();
      if (!validEmail(v)) return say(form, "Please enter a valid email address.", false);
      say(form, "Thanks for subscribing!", true);
      form.reset();
    });
  });

  document.querySelectorAll(".contact-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.message.value.trim()) return say(form, "Please add your name and a message.", false);
      if (!validEmail(f.email.value.trim())) return say(form, "Please enter a valid email address.", false);
      say(form, "Thank you! We will reply soon. (Demo form: connect it to your own backend.)", true);
      form.reset();
    });
  });

  var key = "mh-cart", count = 0;
  try { count = parseInt(localStorage.getItem(key), 10) || 0; } catch (err) {}
  var out = document.getElementById("cart-count");
  if (out) out.textContent = count;
  document.querySelectorAll(".add").forEach(function (b) {
    b.addEventListener("click", function () {
      count += 1;
      try { localStorage.setItem(key, count); } catch (err) {}
      if (out) out.textContent = count;
      b.textContent = "Added \u2713";
      setTimeout(function () { b.textContent = "Add to cart"; }, 1200);
    });
  });
})();
