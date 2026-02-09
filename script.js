/**
 * Yasmina Ghamry - Portfolio Script
 * Smooth scroll, scroll animations, nav toggle, button interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSmoothScroll();
    initScrollAnimations();
    initContactForm();
    initCertificateTooltips();
});

/**
 * Navbar - sticky behavior, mobile toggle
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    // Add scrolled class for subtle background change
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);

    // Mobile menu toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking a link (smooth scroll handles navigation)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

/**
 * Smooth scroll for all anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/**
 * Scroll-based fade/slide animations using Intersection Observer
 */
function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px', // Trigger slightly before in view
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/**
 * Certificate tooltips - show enlarged image when hovering over certificate name
 */
function initCertificateTooltips() {
    const wrappers = document.querySelectorAll('.certificate-name-wrapper');
    wrappers.forEach(wrapper => {
        const card = wrapper.closest('.certificate-card');
        const tooltip = wrapper.querySelector('.certificate-tooltip');
        const tooltipImg = tooltip?.querySelector('img');
        const cardImg = card?.querySelector('.certificate-image img');
        if (!tooltipImg || !cardImg) return;

        wrapper.addEventListener('mouseenter', () => {
            tooltipImg.src = cardImg.src;
            tooltipImg.alt = cardImg.alt;
        });
    });
}

/**
 * Contact form - handle submit (placeholder - customize for your backend)
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Placeholder: Add your form submission logic here
        // e.g., fetch to API, mailto fallback, or form service
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        console.log('Form submitted:', data);
        alert('Thank you for your message! I will get back to you soon.');
        form.reset();
    });
}
