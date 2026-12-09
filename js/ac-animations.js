/* =========================================================
   ALLIANCE CHRÉTIENNE — ANIMATIONS PARTAGÉES
   Script additif : n'altère aucun ID/classe existant,
   ne touche à aucune fonctionnalité (auth, Supabase, etc.).
   Pilote uniquement les classes utilitaires .ac-* définies
   dans css/alliance-theme.css.
   ========================================================= */
(function () {
    "use strict";

    var prefersReduced = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function revealOnScroll() {
        var targets = document.querySelectorAll("[data-ac-animate]");
        if (!targets.length) return;

        if (prefersReduced || !("IntersectionObserver" in window)) {
            targets.forEach(function (el) { el.classList.add("ac-in-view"); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("ac-in-view");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        targets.forEach(function (el) { observer.observe(el); });
    }

    function markPageEnter() {
        var main = document.querySelector("main, .page-content, body > div:first-child");
        if (main && !prefersReduced) {
            main.classList.add("ac-page-in");
        }
    }

    // Boutons/cartes : micro-interaction tactile (ripple léger au clic)
    function attachPressFeedback() {
        document.addEventListener("click", function (e) {
            var el = e.target.closest(".btn-primary, .btn-register, .btn-discover, .admin-card, .profile-card");
            if (!el || prefersReduced) return;
            el.style.transition = "transform .15s ease";
            el.style.transform = "scale(0.985)";
            window.setTimeout(function () {
                el.style.transform = "";
            }, 150);
        }, { passive: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            revealOnScroll();
            markPageEnter();
            attachPressFeedback();
        });
    } else {
        revealOnScroll();
        markPageEnter();
        attachPressFeedback();
    }
})();
