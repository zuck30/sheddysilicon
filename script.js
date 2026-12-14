/* ============================================================
   sheddysilicon
   Small, dependency-free interactions
   ============================================================ */

(function () {
    "use strict";

    var root = document.documentElement;

    /* ---------- Theme ---------- */
    var THEME_KEY = "sheddy-theme";
    var storedTheme = null;

    try {
        storedTheme = localStorage.getItem(THEME_KEY);
    } catch (err) {
        /* storage can be unavailable */
    }

    if (storedTheme === "dark" || storedTheme === "light") {
        root.setAttribute("data-theme", storedTheme);
    } else if (!root.getAttribute("data-theme")) {
        root.setAttribute("data-theme", "light");
    }

    var themeToggle = document.getElementById("themeToggle");

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (err) {
            /* ignore */
        }
        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            );
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
        });
    }

    /* ---------- Music player ---------- */
    var musicBtn = document.getElementById("musicBtn");
    var audio = document.getElementById("audio");

    if (musicBtn && audio) {
        musicBtn.addEventListener("click", function () {
            if (audio.paused) {
                audio.play().catch(function () {
                    /* autoplay / missing file: fail quietly */
                });
            } else {
                audio.pause();
            }
        });

        audio.addEventListener("play", function () {
            musicBtn.classList.add("playing");
            musicBtn.setAttribute("aria-label", "Pause background music");
        });

        audio.addEventListener("pause", function () {
            musicBtn.classList.remove("playing");
            musicBtn.setAttribute("aria-label", "Play background music");
        });

        audio.addEventListener("ended", function () {
            musicBtn.classList.remove("playing");
            musicBtn.setAttribute("aria-label", "Play background music");
        });
    }

    /* ---------- Tanzania flag (strip mosaic) ---------- */
    document.querySelectorAll(".flag").forEach(function (flag) {
        for (var i = 0; i < 15; i++) {
            var strip = document.createElement("span");
            strip.className = "flag-strip";
            strip.style.width = i === 0 ? "2px" : "2.5px";
            if (i > 0) {
                strip.style.marginLeft = "-0.5px";
            }
            strip.style.backgroundPosition = (i === 0 ? 0 : -(i * 2 - 0.5)) + "px 0";
            strip.style.animationDelay = (-i * 0.15).toFixed(2) + "s";
            strip.style.setProperty("--flag-amp", (i * 0.114).toFixed(3) + "px");
            flag.appendChild(strip);
        }
    });

    /* ---------- Seamless marquee ---------- */
    document.querySelectorAll(".marquee").forEach(function (marquee) {
        var track = marquee.querySelector(".marquee-track");
        if (!track) {
            return;
        }
        var clone = track.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        marquee.appendChild(clone);
    });

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) {
            el.classList.add("visible");
        });
    } else {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
        );

        revealEls.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* ---------- Setup lightbox ---------- */
    var lightbox = document.getElementById("lightbox");
    var lightboxImage = document.getElementById("lightboxImage");
    var lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImage) {
        var openLightbox = function (src, alt) {
            lightboxImage.src = src;
            lightboxImage.alt = alt || "Enlarged view";
            lightbox.classList.add("open");
            document.body.style.overflow = "hidden";
            if (lightboxClose) {
                lightboxClose.focus();
            }
        };

        var closeLightbox = function () {
            lightbox.classList.remove("open");
            lightboxImage.src = "";
            document.body.style.overflow = "";
        };

        document.querySelectorAll(".setup-view-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var item = btn.closest(".setup-item");
                var img = item ? item.querySelector("img") : null;
                if (img) {
                    openLightbox(img.src, img.alt);
                }
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener("click", closeLightbox);
        }

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && lightbox.classList.contains("open")) {
                closeLightbox();
            }
        });
    }
})();
