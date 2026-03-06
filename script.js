// Toggle between Work and About pages
const toggleBtns = document.querySelectorAll('.toggle-btn');
const pages = document.querySelectorAll('.page');

toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        toggleBtns.forEach(b => b.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));

        // Show corresponding page
        const pageName = btn.getAttribute('data-page');
        document.querySelector(`.${pageName}-page`).classList.add('active');
    });
});

// Check URL hash on page load to show About page if needed
window.addEventListener('load', () => {
    if (window.location.hash === '#about') {
        // Remove active class from all buttons
        toggleBtns.forEach(b => b.classList.remove('active'));

        // Add active class to About button
        const aboutBtn = document.querySelector('[data-page="about"]');
        if (aboutBtn) {
            aboutBtn.classList.add('active');
        }

        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));

        // Show About page
        const aboutPage = document.querySelector('.about-page');
        if (aboutPage) {
            aboutPage.classList.add('active');
        }
    }
});

// Progressive Disclosure - Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});
