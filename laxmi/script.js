// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {
    // Preloader functionality
    window.addEventListener('load', function() {
        setTimeout(function() {
            const preloader = document.querySelector('.preloader');
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 1500); // Preloader will be visible for 1.5 seconds
    });

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                entry.target.classList.remove('fade-out');
                
                // Special handling for skill bars animation
                if (entry.target.classList.contains('skill-level')) {
                    entry.target.style.width = entry.target.getAttribute('style').match(/width:\s*(\d+%)/)[1];
                }
            }
        });
    }, observerOptions);

    // Elements to observe for scroll animations
    const fadeElements = document.querySelectorAll('.timeline-item, .certificate-card, .project-card, .activity-card, .skill-category');
    fadeElements.forEach(el => {
        el.classList.add('fade-out');
        observer.observe(el);
    });

    // Observe skill bars for animation
    const skillBars = document.querySelectorAll('.skill-level');
    skillBars.forEach(bar => {
        observer.observe(bar);
    });

    // WhatsApp Form Functionality
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent the default form submission
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Create the WhatsApp message
        const whatsappMessage = `Hi Lakshmi Durga, I visited your portfolio and would like to discuss an opportunity.%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
        
        // Create the WhatsApp URL
        const whatsappURL = `https://wa.me/918367748967?text=${whatsappMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');
        
        // Reset the form
        contactForm.reset();
        
        // Show a success message (optional)
        const successMessage = document.createElement('div');
        successMessage.textContent = 'Opening WhatsApp...';
        successMessage.style.position = 'fixed';
        successMessage.style.bottom = '20px';
        successMessage.style.right = '20px';
        successMessage.style.backgroundColor = '#4CAF50';
        successMessage.style.color = 'white';
        successMessage.style.padding = '10px 20px';
        successMessage.style.borderRadius = '5px';
        successMessage.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
        successMessage.style.zIndex = '1000';
        
        document.body.appendChild(successMessage);
        
        // Remove the success message after 3 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    });

    // Resume Download Button
    const resumeBtn = document.getElementById('resumeBtn');
    
    resumeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create a temporary link element to trigger the download
        const link = document.createElement('a');
        
        // Set the href to the path of your resume file
        // Replace 'path/to/your/resume.pdf' with the actual path to your resume
        link.href = 'path/to/your/resume.pdf';
        
        // Set the download attribute with the desired file name
        link.download = 'VAYYETI_LAKSHMI_DURGA_Resume.pdf';
        
        // Append the link to the body
        document.body.appendChild(link);
        
        // Trigger the click event on the link
        link.click();
        
        // Remove the link from the body
        document.body.removeChild(link);
        
        // Show a success message
        const successMessage = document.createElement('div');
        successMessage.textContent = 'Downloading resume...';
        successMessage.style.position = 'fixed';
        successMessage.style.bottom = '20px';
        successMessage.style.right = '20px';
        successMessage.style.backgroundColor = '#3498db';
        successMessage.style.color = 'white';
        successMessage.style.padding = '10px 20px';
        successMessage.style.borderRadius = '5px';
        successMessage.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
        successMessage.style.zIndex = '1000';
        
        document.body.appendChild(successMessage);
        
        // Remove the success message after 3 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    });

    // Active Navigation Link
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .certificate-card, .project-card, .activity-card, .skill-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});