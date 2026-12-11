/* Quiet Human — interactions v1. Rename file on each release to cache-bust. */
(function () {
  "use strict";

  /* Announcement rotator */
  var rot = document.querySelector(".announce .rot");
  if (rot) {
    var msgs = [
      "One thoughtful email each Sunday — <b>subscribe free</b>",
      "New essays on psychology, faith, and nature — <b>read the latest</b>",
      "Slow reading for a busy mind — <b>join Quiet Human</b>"
    ];
    var i = 0;
    setInterval(function () {
      rot.classList.add("out");
      setTimeout(function () {
        i = (i + 1) % msgs.length;
        rot.innerHTML = msgs[i];
        rot.classList.remove("out");
      }, 360);
    }, 4200);
  }

  /* Mobile menu */
  var burger = document.querySelector(".burger");
  var menu = document.querySelector(".mobile-menu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Scroll reveal, once */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  /* Forms: subscribe + contact via fetch to PHP backend */
  document.querySelectorAll("form[data-endpoint]").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var msg = form.querySelector(".form-msg");
      var btn = form.querySelector("[type=submit]");
      var original = btn ? btn.innerHTML : "";
      function show(kind, text) {
        if (msg) { msg.className = "form-msg " + kind; msg.textContent = text; }
      }
      var email = form.querySelector("[name=email]");
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        show("err", "Please enter a valid email address.");
        email.focus();
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      fetch(form.getAttribute("data-endpoint"), {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      }).then(function (r) {
        return r.json().catch(function () { return { ok: false }; });
      }).then(function (data) {
        if (data && data.ok) {
          show("ok", data.message || "Thank you. You are on the list.");
          form.reset();
        } else {
          show("err", (data && data.message) || "Something went wrong. Please try again in a moment.");
        }
      }).catch(function () {
        show("err", "The form could not be sent right now. If you are viewing a local preview, this works once the site is on PHP hosting.");
      }).finally(function () {
        if (btn) { btn.disabled = false; btn.innerHTML = original; }
      });
    });
  });

  /* Search page */
  var searchInput = document.getElementById("search-input");
  var resultsBox = document.getElementById("search-results");
  if (searchInput && resultsBox) {
    var index = [];
    var base = document.body.getAttribute("data-base") || "";
    fetch(base + "search-index.json").then(function (r) { return r.json(); }).then(function (data) {
      index = data;
      var q = new URLSearchParams(location.search).get("q") || "";
      if (q) { searchInput.value = q; }
      render(q);
    }).catch(function () {
      resultsBox.innerHTML = '<p class="no-results">Search is unavailable right now. Please browse the articles page instead.</p>';
    });
    function render(q) {
      q = (q || "").trim().toLowerCase();
      var hits = index.filter(function (item) {
        if (!q) return true;
        return (item.title + " " + item.category + " " + item.excerpt + " " + item.keywords).toLowerCase().indexOf(q) !== -1;
      });
      if (!hits.length) {
        resultsBox.innerHTML = '<p class="no-results">No articles matched “' + q.replace(/</g, "&lt;") + '”. Try a broader word, such as nature, habits, or gratitude.</p>';
        return;
      }
      resultsBox.innerHTML = hits.map(function (item) {
        return '<a class="result-row" href="' + base + item.url + '">' +
          '<img src="' + base + item.image + '" alt="">' +
          '<span><h3>' + item.title + '</h3><span class="url">' + item.url + '</span><p>' + item.excerpt + '</p></span>' +
          '<span class="result-arrow">→</span></a>';
      }).join("");
    }
    searchInput.addEventListener("input", function () { render(searchInput.value); });
    var form = document.getElementById("search-form");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); render(searchInput.value); });
  }
})();
