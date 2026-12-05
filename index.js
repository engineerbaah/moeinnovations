const getLoader = () => document.getElementById("loader");

let loadFallbackTimer = null;

const hideLoader = () => {
    if (loadFallbackTimer) {
        clearTimeout(loadFallbackTimer);
        loadFallbackTimer = null;
    }
    const loader = getLoader();
    if (loader) loader.classList.add("hidden");
};

const showLoader = () => {
    const loader = getLoader();
    if (loader) loader.classList.remove("hidden");
};

// Hide the loader as soon as the browser finishes loading
if (document.readyState === "complete") {
    hideLoader();
} else {
    window.addEventListener("load", hideLoader, { once: true });
    // Safety fallback in case a third-party resource hangs indefinitely
    loadFallbackTimer = setTimeout(hideLoader, 10000);
}

// Ensure loader is hidden when returning via browser Back/Forward cache (bfcache)
window.addEventListener("pageshow", (event) => {
    if (event.persisted || document.readyState === "complete") {
        hideLoader();
    }
});

// Show loader when the browser actually begins unloading for navigation
window.addEventListener("beforeunload", showLoader);

document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('header nav ul');
    const backToTop = document.getElementById('back-to-top');

    if (document.readyState === "complete") {
        hideLoader();
    }

    // Toggle navigation menu on mobile
    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            burger.classList.toggle('active');
        });
    }

    // Back to Top Button
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Show loader immediately for valid same-origin page navigations without blocking the browser
    document.addEventListener("click", (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
            return;
        }

        const link = e.target.closest("a");
        if (!link || !link.href || link.target === "_blank" || link.hasAttribute("download")) {
            return;
        }

        let targetUrl;
        try {
            targetUrl = new URL(link.href, window.location.href);
        } catch {
            return;
        }

        if (targetUrl.origin !== window.location.origin) {
            return;
        }

        // Ignore same-page hash links (e.g. "#", "#section")
        const isSamePage =
            targetUrl.pathname === window.location.pathname &&
            targetUrl.search === window.location.search;
        if (isSamePage) {
            return;
        }

        showLoader();
    });
});