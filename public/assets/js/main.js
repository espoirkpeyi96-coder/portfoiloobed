/* ==========================================================================
   Portfolio — Nansome Obed Soumé
   main.js — comportements communs à toutes les pages
     · menu mobile accessible
     · aperçu agrandi des photos de projets
     · en-tête compact au défilement
     · animations d'apparition discrètes (IntersectionObserver)
     · année automatique dans le pied de page
   Aucune dépendance externe.
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- 1. Menu mobile ---------------------------------------------------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");

  function closeNav(restoreFocus) {
    if (!nav || !burger) return;
    var wasOpen = isNavOpen();
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
    if (restoreFocus && wasOpen) burger.focus();
  }

  function isNavOpen() {
    return !!burger && burger.getAttribute("aria-expanded") === "true";
  }

  function openNav() {
    if (!nav || !burger) return;
    nav.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Fermer le menu");
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      if (isNavOpen()) { closeNav(); } else { openNav(); }
    });

    // Fermeture au clic sur un lien
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    // Fermeture avec Échap
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isNavOpen()) closeNav(true);
    });

    // Fermeture au clic extérieur
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !burger.contains(e.target)) closeNav();
    });

    // Réinitialisation si l'on repasse en affichage large
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) closeNav();
    });
  }

  /* ---- 2. En-tête au défilement ----------------------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- 3. Apparition progressive --------------------------------------- */
  var revealTargets = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealTargets.forEach(function (el) { observer.observe(el); });

    // Filet de sécurité : si l'observateur ne se déclenche pas (navigateur
    // capricieux, capture d'écran, impression), le contenu devient visible
    // après 3 s. Le contenu ne reste jamais caché.
    window.setTimeout(function () {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 3000);
  }

  /* ---- 4. Année du pied de page ---------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---- 5. Agrandissement des photos ------------------------------------ */
  var imageZoom = document.querySelector(".image-zoom");
  if (imageZoom && typeof imageZoom.showModal === "function") {
    var zoomImage = imageZoom.querySelector(".image-zoom__image");
    var zoomCaption = imageZoom.querySelector("figcaption");
    var zoomClose = imageZoom.querySelector(".image-zoom__close");

    if (zoomImage && zoomCaption && zoomClose) {
      document.querySelectorAll("[data-image-zoom]").forEach(function (trigger) {
        trigger.addEventListener("click", function (event) {
          var image = trigger.querySelector("img");
          if (!image) return;
          event.preventDefault();
          zoomImage.src = trigger.href;
          zoomCaption.textContent = image.alt;
          imageZoom.showModal();
        });
      });

      zoomClose.addEventListener("click", function () {
        imageZoom.close();
      });

      imageZoom.addEventListener("click", function (event) {
        if (event.target === imageZoom) imageZoom.close();
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && imageZoom.open) {
          event.preventDefault();
          imageZoom.close();
        }
      });

      imageZoom.addEventListener("close", function () {
        zoomImage.removeAttribute("src");
        zoomCaption.textContent = "";
      });
    }
  }

  /* ---- 6. Défilement doux pour les ancres internes --------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    var id = link.getAttribute("href");
    if (!id || id === "#") return;
    link.addEventListener("click", function (e) {
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
      // Accessibilité : on déplace le focus sur la section ciblée
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
})();
