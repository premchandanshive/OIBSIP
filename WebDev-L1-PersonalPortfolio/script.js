// Scroll to top on reload
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
}

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon from bars to times
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Active Link Highlight on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Scroll Animations using Intersection Observer
const observerOptions = {
    threshold: 0.15 // Trigger when 15% of the element is visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Special handling for skills to trigger animation
            if (entry.target.classList.contains('skill-box')) {
                entry.target.classList.add('show-skill');
                const bar = entry.target.querySelector('.skill-per');
                // The width transition is handled by CSS, we just need to set the width
                // But wait, the width is set in inline styles or classes in HTML?
                // The previous CSS had: .skill-per.html { width: 95%; } etc. 
                // But we set width: 0 initially in new CSS.
                // We need to restore the target width. 
                // However, the classes .html, .css etc still have the width rules.
                // The 'width: 0' in .skill-per selector might be overridden by specific classes like .skill-per.html
                // Let's fix this logic: The specific class should be applied or a variable used.
                // Actually, due to cascade, .skill-per.html has higher specificity than .skill-per
                // So width is already 95%. To animate from 0, we need to override it initially or toggle the class.
                // Better approach: Set width to 0 via inline style initially in HTML or JS, then remove it.
            }
        }
    });
}, observerOptions);

// Target elements for animation
// We need to add 'hidden' classes to elements in HTML, or do it here dynamically if we want to avoid HTML edits (but prompt said don't change layout, adding classes is fine).
// Text elements
document.querySelectorAll('.hero-content, .about-text, .section-title').forEach(el => {
    el.classList.add('hidden-left'); // or mix directions
    observer.observe(el);
});

// Images
document.querySelectorAll('.hero-image, .about-image').forEach(el => {
    el.classList.add('hidden-scale');
    observer.observe(el);
});

// Cards (Services, Portfolio)
document.querySelectorAll('.service-card, .project-card').forEach((el, index) => {
    el.classList.add('hidden-up');
    // Stagger delay
    el.style.transitionDelay = `${index % 3 * 200}ms`;
    observer.observe(el);
});

// Contact Form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.classList.add('hidden-up');
    observer.observe(contactForm);
}

// Skills
document.querySelectorAll('.skill-box').forEach((el, index) => {
    // el.classList.add('hidden'); // We handle internal parts 
    observer.observe(el);
});

// Fix for Skill Bars Animation
// We need to make sure they start at 0 width.
// Since specific classes like .skill-per.html { width: 95% } exist, we need to override them initially.
// We can simply remove the specific class initially and add it back, or use a data attribute.
// Let's use a simpler way: Check the computed width or class and animate it.
// Actually, in CSS I removed the specific widths? No, they are there.
// Let's modify the keys logic:
// 1. Remove the specific class (e.g. 'html') from .skill-per in HTML? No, avoiding HTML file heavy edits if possible.
// 2. Set style.width = '0' in JS on load, then set it to target on intersection.

document.querySelectorAll('.skill-per').forEach(per => {
    // Store target width from the class (or dataset if we had it)
    // Since we can't easily read the CSS rule value from JS without getComputedStyle which gives pixels...
    // Let's assume the CSS rules apply. 
    // To animate from 0, we add a class 'start-0' that forces width: 0 !important
    per.style.width = '0';
    per.style.transition = 'width 1.5s ease-in-out';
});

// Updated Observer for Skills
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-skill');
            const per = entry.target.querySelector('.skill-per');
            // We need to know what width to set it to.
            // The classes .html, .css etc have the widths.
            // By removing the inline style width='0', the CSS class width should take over.
            per.style.width = ''; // Remove inline 0, let CSS take over
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-box').forEach(box => {
    skillObserver.observe(box);
});
