/* =====================================================
   AMNA RASHEED | PORTFOLIO - JAVASCRIPT
   Features: mobile menu, typing effect, scroll progress,
   active nav link, reveal animations, counters,
   image lightbox, form validation, back-to-top
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    var header = document.querySelector("header");
    var progressBar = document.getElementById("scrollProgress");
    var backToTop = document.getElementById("backToTop");
    var menuToggle = document.getElementById("menuToggle");
    var navLinks = document.getElementById("navLinks");
    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- 1. Footer year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- 2. Mobile menu ---------- */
    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function () {
        var isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    /* ---------- 3. Typing effect ---------- */
    var typedEl = document.getElementById("typed");
    var roles = [
        "Software Engineering Student",
        "Full-Stack Developer",
        "Database Enthusiast",
        "AI Explorer"
    ];

    if (typedEl) {
        if (prefersReducedMotion) {
            typedEl.textContent = roles[0];
        } else {
            var roleIndex = 0, charIndex = 0, deleting = false;

            (function type() {
                var current = roles[roleIndex];
                typedEl.textContent = current.substring(0, charIndex);
                var delay = deleting ? 45 : 90;

                if (!deleting && charIndex === current.length) {
                    deleting = true;
                    delay = 1600;
                } else if (deleting && charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    delay = 400;
                }
                charIndex += deleting ? -1 : 1;
                setTimeout(type, delay);
            })();
        }
    }

    /* ---------- 4. Scroll handling (progress, header, back-to-top) ---------- */
    function onScroll() {
        var scrollTop = window.scrollY || document.documentElement.scrollTop;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        progressBar.style.width = percent + "%";
        header.classList.toggle("scrolled", scrollTop > 10);
        backToTop.classList.toggle("show", scrollTop > 500);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ---------- 5. Highlight active nav link ---------- */
    var sections = document.querySelectorAll("main section[id]");
    var links = navLinks.querySelectorAll("a");

    if ("IntersectionObserver" in window) {
        var navObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    links.forEach(function (link) {
                        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
                    });
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        sections.forEach(function (section) { navObserver.observe(section); });
    }

    /* ---------- 6. Reveal on scroll ---------- */
    var revealTargets = document.querySelectorAll(
        ".section-title, .about-text, .education-card, .edu-table-wrapper, .sub-heading, .tags, " +
        ".skill-card, .student-skill-card, .superpowers div, .service-card, .price-card, " +
        ".project-card, .contact-info, .contact-form-container"
    );

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        var revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealTargets.forEach(function (el, i) {
            el.classList.add("reveal");
            el.style.transitionDelay = (i % 4) * 80 + "ms";
            revealObserver.observe(el);
        });
    }

    /* ---------- 7. Animated counters ---------- */
    document.querySelectorAll("[data-count]").forEach(function (el) {
        var target = parseFloat(el.dataset.count);
        var decimals = parseInt(el.dataset.decimals || "0", 10);

        if (prefersReducedMotion) {
            el.textContent = target.toFixed(decimals);
            return;
        }

        var duration = 1500, start = null;
        function step(timestamp) {
            if (!start) start = timestamp;
            var progress = Math.min((timestamp - start) / duration, 1);
            el.textContent = (target * progress).toFixed(decimals);
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    });

    /* ---------- 8. Image lightbox ---------- */
    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close image">&times;</button><img alt="">';
    document.body.appendChild(lightbox);
    var lightboxImg = lightbox.querySelector("img");

    function closeLightbox() { lightbox.classList.remove("open"); }

    document.querySelectorAll(".zoomable").forEach(function (img) {
        img.addEventListener("click", function () {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add("open");
        });
    });

    lightbox.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { closeLightbox(); closeMenu(); }
    });

    /* ---------- 9. Contact form validation ---------- */
    var form = document.getElementById("contactForm");
    var statusEl = document.getElementById("formStatus");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function showError(input, message) {
        input.classList.add("error");
        var msg = input.parentElement.querySelector(".field-error");
        if (!msg) {
            msg = document.createElement("small");
            msg.className = "field-error";
            input.parentElement.appendChild(msg);
        }
        msg.textContent = message;
    }

    function clearError(input) {
        input.classList.remove("error");
        var msg = input.parentElement.querySelector(".field-error");
        if (msg) msg.remove();
    }

    function validate(input) {
        var value = input.value.trim();
        clearError(input);

        if (!value) {
            showError(input, "This field is required.");
            return false;
        }
        if (input.type === "email" && !emailPattern.test(value)) {
            showError(input, "Please enter a valid email address.");
            return false;
        }
        if (input.id === "message" && value.length < 10) {
            showError(input, "Message should be at least 10 characters.");
            return false;
        }
        return true;
    }

    if (form) {
        var fields = form.querySelectorAll("input, textarea");

        fields.forEach(function (field) {
            field.addEventListener("blur", function () { validate(field); });
            field.addEventListener("input", function () {
                if (field.classList.contains("error")) validate(field);
            });
        });

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var allValid = true;
            fields.forEach(function (field) {
                if (!validate(field)) allValid = false;
            });

            statusEl.className = "form-status";

            if (!allValid) {
                statusEl.textContent = "Please fix the highlighted fields.";
                statusEl.classList.add("fail");
                return;
            }

            /* No backend: open the visitor's email app with the message ready to send */
            var name = form.querySelector("#name").value.trim();
            var email = form.querySelector("#email").value.trim();
            var subject = form.querySelector("#subject").value.trim();
            var message = form.querySelector("#message").value.trim();

            var body = message + "\n\n- " + name + " (" + email + ")";
            window.location.href = "mailto:amna.517x@gmail.com?subject=" +
                encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

            statusEl.textContent = "Thank you, " + name + "! Your email app is opening with your message.";
            statusEl.classList.add("success");
            form.reset();
        });
    }
});
