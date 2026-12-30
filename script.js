/* Tasos Kitsos website: small page behaviours.
   You do not need to edit this file. */

document.documentElement.classList.add("has-script");

document.addEventListener("DOMContentLoaded", function () {
  // 1. Phone menu
  var button = document.querySelector(".menu-button");
  var nav = document.getElementById("site-menu");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Close" : "Menu";
  }
  button.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); button.focus(); }
  });

  // 2. Abstracts: a button appears only when a paper has an abstract
  document.querySelectorAll(".paper").forEach(function (paper, i) {
    var abstract = paper.querySelector(".abstract");
    var links = paper.querySelector(".links");
    if (!abstract || !links) return;
    abstract.hidden = true;
    if (!abstract.textContent.trim()) return;
    abstract.id = "abstract-" + (i + 1);
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "Abstract";
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-controls", abstract.id);
    b.addEventListener("click", function () {
      abstract.hidden = !abstract.hidden;
      b.setAttribute("aria-expanded", String(!abstract.hidden));
    });
    links.prepend(b);
  });

  // 3. Show the current section in the menu
  var items = Array.from(nav.querySelectorAll('a[href^="#"]'));
  var parts = items.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function mark() {
    var now = 0;
    parts.forEach(function (s, i) { if (s.getBoundingClientRect().top < 160) now = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) now = items.length - 1;
    items.forEach(function (a, i) {
      if (i === now) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", mark, { passive: true });
  mark();
});
