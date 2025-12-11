// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Ensure iframe loads properly
const iframe = document.querySelector('iframe');
if (iframe) {
    iframe.style.border = 'none';
    iframe.style.borderRadius = '8px';
}

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Add animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards for animation
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
});

// Add hover effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        this.style.transform = 'translateY(-2px)';
    });

    button.addEventListener('mouseleave', function(e) {
        this.style.transform = 'translateY(0)';
    });
});

// Add click analytics (optional - remove if not needed)
function trackEvent(eventName, element) {
    // Example: Track button clicks
    console.log('Event:', eventName, 'Element:', element);

    // You can add analytics code here
    // gtag('event', eventName, { element: element });
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('button_click', this.textContent);
    });
});

// Easter egg: Konami code for fun
let konamiCode = [];
const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-secretCode.length);

    if (konamiCode.join(',') === secretCode.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 5s ease-in-out';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Language Toggle Functionality
const langToggle = document.getElementById('langToggle');
const langText = document.querySelector('.lang-text');
let currentLang = localStorage.getItem('preferredLanguage') || 'en';

// Function to update all text based on selected language
function updateLanguage(lang) {
    // Update the button text
    langText.textContent = lang === 'en' ? 'EN' : '中文';

    // Find all elements with data-en and data-zh attributes
    const translatableElements = document.querySelectorAll('[data-en][data-zh]');

    translatableElements.forEach(element => {
        if (element.tagName === 'INPUT' && element.type === 'placeholder') {
            // Handle input placeholders
            element.placeholder = lang === 'en' ? element.dataset.en : element.dataset.zh;
        } else {
            // Handle regular elements
            element.textContent = lang === 'en' ? element.dataset.en : element.dataset.zh;
        }
    });

    // Update page title
    document.title = lang === 'en'
        ? 'FreeAI Image Generator - Create Stunning Images for Free'
        : 'FreeAI 图像生成器 - 免费创建精美图像';

    // Update HTML lang attribute
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

    // Save preference
    localStorage.setItem('preferredLanguage', lang);
    currentLang = lang;
}

// Toggle language when button is clicked
langToggle.addEventListener('click', function() {
    const newLang = currentLang === 'en' ? 'zh' : 'en';
    updateLanguage(newLang);

    // Add animation to the button
    this.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        this.style.transform = 'rotate(0deg)';
    }, 300);
});

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    updateLanguage(currentLang);
});

// Also update when DOM content is loaded if already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateLanguage(currentLang));
} else {
    updateLanguage(currentLang);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');

    // Animate hamburger menu
    const spans = this.querySelectorAll('span');
    if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav') && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});