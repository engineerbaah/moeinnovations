document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('header nav ul');
    const backToTop = document.getElementById('back-to-top');

    // Hide the loader once the page is fully loaded
    window.addEventListener("load", () => {
        if (loader) loader.classList.add("hidden");
    });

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

    // Show the loader when navigating to a new page
    document.querySelectorAll("a").forEach((link) => {
        if (link.target !== "_blank" && link.href) {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                if (loader) loader.classList.remove("hidden");

                setTimeout(() => {
                    window.location.href = link.href;
                }, 300);
            });
        }
    });
});