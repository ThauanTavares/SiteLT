// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            mobileMenu.classList.add('hidden');
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section-visible').forEach(section => {
    observer.observe(section);
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    formMessage.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');
    formMessage.classList.add('bg-green-100', 'text-green-700');
    formMessage.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    
    contactForm.reset();
    
    setTimeout(() => {
        formMessage.classList.add('hidden');
    }, 5000);
});

// Newsletter form
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    const message = document.createElement('div');
    message.className = 'mt-2 text-green-400 text-sm';
    message.textContent = 'Obrigado por se inscrever!';
    
    const existingMessage = newsletterForm.parentElement.querySelector('.mt-2');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    newsletterForm.parentElement.appendChild(message);
    newsletterForm.reset();
    
    setTimeout(() => {
        message.remove();
    }, 3000);
});