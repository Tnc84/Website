// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Validation and Handling
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        let isValid = true;
        const errors = [];
        
        // Name validation
        if (name === '') {
            isValid = false;
            errors.push('Name is required');
            showFieldError('name', 'Name is required');
        } else {
            clearFieldError('name');
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            isValid = false;
            errors.push('Email is required');
            showFieldError('email', 'Email is required');
        } else if (!emailRegex.test(email)) {
            isValid = false;
            errors.push('Please enter a valid email address');
            showFieldError('email', 'Please enter a valid email address');
        } else {
            clearFieldError('email');
        }
        
        // Subject validation
        if (subject === '') {
            isValid = false;
            errors.push('Subject is required');
            showFieldError('subject', 'Subject is required');
        } else {
            clearFieldError('subject');
        }
        
        // Message validation
        if (message === '') {
            isValid = false;
            errors.push('Message is required');
            showFieldError('message', 'Message is required');
        } else if (message.length < 10) {
            isValid = false;
            errors.push('Message must be at least 10 characters long');
            showFieldError('message', 'Message must be at least 10 characters long');
        } else {
            clearFieldError('message');
        }
        
        if (isValid) {
            // Form is valid - in a real application, you would send this to a server
            // For now, we'll just show a success message
            showSuccessMessage();
            contactForm.reset();
        } else {
            showErrorMessage(errors.join(', '));
        }
    });
}

// Helper functions for form validation
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    // Remove existing error message
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error styling
    field.style.borderColor = '#ef4444';
    
    // Add error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    errorElement.style.display = 'block';
    errorElement.textContent = message;
    formGroup.appendChild(errorElement);
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    field.style.borderColor = '#e5e7eb';
    
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function showSuccessMessage() {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageElement = document.createElement('div');
    messageElement.className = 'form-message success-message';
    messageElement.style.cssText = `
        padding: 1rem;
        margin-bottom: 1rem;
        background-color: #10b981;
        color: white;
        border-radius: 8px;
        text-align: center;
        font-weight: 500;
    `;
    messageElement.textContent = 'Thank you! Your message has been sent successfully.';
    
    contactForm.insertBefore(messageElement, contactForm.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
}

function showErrorMessage(message) {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageElement = document.createElement('div');
    messageElement.className = 'form-message error-message';
    messageElement.style.cssText = `
        padding: 1rem;
        margin-bottom: 1rem;
        background-color: #ef4444;
        color: white;
        border-radius: 8px;
        text-align: center;
        font-weight: 500;
    `;
    messageElement.textContent = message;
    
    contactForm.insertBefore(messageElement, contactForm.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
}

// Intersection Observer for Fade-in Animations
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
    const animateElements = document.querySelectorAll('.feature-card, .skill-category, .project-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add smooth scroll behavior for better UX
document.documentElement.style.scrollBehavior = 'smooth';

