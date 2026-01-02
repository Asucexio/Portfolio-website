// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');

function highlightActiveSection() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = '';
            });
            if (navLink) {
                navLink.style.color = 'var(--primary-color)';
            }
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.project-card, .stat-item, .contact-item, .grid-item');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const message = contactForm.querySelector('textarea').value;
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Typing effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add scroll reveal animation
function revealOnScroll() {
    const reveals = document.querySelectorAll('.section-title, .about-text, .contact-subtitle');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize reveal animations
document.querySelectorAll('.section-title, .about-text, .contact-subtitle').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Run once on load

// Professional Rotating Text Effect
document.addEventListener('DOMContentLoaded', () => {
    const rotatingText = document.querySelector('.rotating-text');
    const texts = [
        'Frontend Developer',
         
        'Full Stack Developer',
        'Software Engineer',
        'UI/UX Designer'
    ];
    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;
    let deletingSpeed = 40;
    let pauseTime = 2000; // Pause before deleting
    let pauseAfterDelete = 300; // Pause before typing next text

    function typeText() {
        const currentText = texts[currentTextIndex];
        
        if (!isDeleting && currentCharIndex < currentText.length) {
            // Typing
            rotatingText.textContent = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            setTimeout(typeText, typingSpeed);
        } else if (isDeleting && currentCharIndex > 0) {
            // Deleting
            rotatingText.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            setTimeout(typeText, deletingSpeed);
        } else if (!isDeleting && currentCharIndex === currentText.length) {
            // Finished typing, pause then start deleting
            isDeleting = true;
            setTimeout(typeText, pauseTime);
        } else if (isDeleting && currentCharIndex === 0) {
            // Finished deleting, move to next text
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % texts.length;
            setTimeout(typeText, pauseAfterDelete);
        }
    }

    // Start the typing effect
    typeText();

    // Theme selector for rotating text color
    const themeSelector = document.getElementById('theme-selector');
    const themes = {
        default: { gradient: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)', cursor: '#ffffff' },
        purple: { gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)', cursor: '#ffffff' },
        pink: { gradient: 'linear-gradient(135deg, #ff7ab6 0%, #ec4899 100%)', cursor: '#ffffff' },
        cyan: { gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', cursor: '#ffffff' },
        gold: { gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', cursor: '#1f2937' }
    };

    function applyTheme(name) {
        const theme = themes[name] || themes.default;
        document.documentElement.style.setProperty('--rotating-text-gradient', theme.gradient);
        document.documentElement.style.setProperty('--rotating-cursor-color', theme.cursor);
    }

    // Restore saved theme
    const saved = localStorage.getItem('rotatingTextTheme') || 'default';
    if (themeSelector) {
        themeSelector.value = saved;
        applyTheme(saved);

        themeSelector.addEventListener('change', (e) => {
            const val = e.target.value;
            applyTheme(val);
            localStorage.setItem('rotatingTextTheme', val);
        });
    } else {
        applyTheme(saved);
    }
});

