(function () {
  "use strict";
  var ano = document.getElementById("ano"); if (ano) ano.textContent = new Date().getFullYear();
  var bar = document.getElementById("bar");
  var onScroll = function () { bar.classList.toggle("is-solid", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("menu");
  function setMenu(open) { btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Fechar" : "Menu"; nav.classList.toggle("is-open", open); }
  btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); btn.focus(); } });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll("main h2, main .svc, main figure, .facts li, .why__list li");
  els.forEach(function (el, i) { el.classList.add("reveal"); if (!reduce) el.style.transitionDelay = (i % 4) * 70 + "ms"; });
  if (reduce || !("IntersectionObserver" in window)) els.forEach(function (el) { el.classList.add("is-in"); });
  else { var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { threshold: 0.08 }); els.forEach(function (el) { io.observe(el); }); }

  // Galeria com ampliação
  var box = document.getElementById("lightbox");
  if (box && box.showModal) {
    var bimg = box.querySelector("img"), bcap = box.querySelector("figcaption"), list = [], idx = 0, opener = null;
    var show = function (i) { idx = (i + list.length) % list.length; var f = list[idx]; var im = f.querySelector("img"); bimg.src = im.currentSrc || im.src; bimg.alt = im.alt; var c = f.querySelector("figcaption"); bcap.textContent = c ? c.textContent : ""; };
    document.querySelectorAll("[data-gallery] .zoom").forEach(function (z) {
      var im = z.querySelector("img"); z.setAttribute("aria-label", "Ampliar foto: " + im.alt);
      z.addEventListener("click", function () { var g = z.closest("[data-gallery]"); list = Array.prototype.slice.call(g.querySelectorAll("figure")).filter(function (f) { return f.querySelector(".zoom"); }); if (!list.length) list = [z.closest("figure")]; opener = z; show(list.indexOf(z.closest("figure"))); box.showModal(); });
    });
    box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
    box.querySelector(".lightbox__prev").addEventListener("click", function () { show(idx - 1); });
    box.querySelector(".lightbox__next").addEventListener("click", function () { show(idx + 1); });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.tagName === "FIGURE") box.close(); });
    box.addEventListener("close", function () { if (opener) opener.focus(); });
  } else { document.querySelectorAll(".zoom").forEach(function (z) { z.style.cursor = "default"; }); }

  // Formulário para o WhatsApp
  var form = document.getElementById("lead-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (n) { return (form.elements[n].value || "").trim(); }, err = document.getElementById("form-error");
    if (!v("nome") || !v("cidade")) { err.hidden = false; (v("nome") ? form.elements.cidade : form.elements.nome).focus(); return; }
    err.hidden = true;
    var t = "Olá! Acessei o site da Rio Verde Poços Artesianos e gostaria de solicitar um orçamento.\n\nNome: " + v("nome") + (v("telefone") ? "\nTelefone: " + v("telefone") : "") + "\nCidade: " + v("cidade") + "\nServiço: " + v("servico") + (v("descricao") ? "\nNecessidade: " + v("descricao") : "");
    window.open("https://wa.me/" + form.dataset.wa + "?text=" + encodeURIComponent(t), "_blank", "noopener");
  });
})();
