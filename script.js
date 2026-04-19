// script.js - FitPulse Interactive Features
// Theme Toggle, Animations, Mobile Menu, Pricing Toggle, Stats Counter, App Preview

document.addEventListener('DOMContentLoaded', function() {
    // Loader
    window.addEventListener('load', () => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
        }, 500);
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        themeToggle.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu on link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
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

    // Animated Stats Counter
    function animateStats() {
        const stats = document.querySelectorAll('.stat-num');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const count = parseInt(stat.innerText.replace(/,/g, ''));
            const increment = target / 100;
            const timer = setInterval(() => {
                if (count >= target) {
                    stat.innerText = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    stat.innerText = Math.floor(count + increment).toLocaleString();
                }
            }, 20);
        });
    }

    // Intersection Observer for Stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(document.querySelector('.hero-stats'));

    // Pricing Toggle
    const pricingToggle = document.getElementById('pricing-toggle');
    const prices = document.querySelectorAll('.price');
    const periods = document.querySelectorAll('.period');
    
    pricingToggle.addEventListener('change', function() {
        const isYearly = this.checked;
        prices.forEach((price, index) => {
            const monthlyPrices = [9, 19, 29];
            const yearlyPrices = [90, 180, 260]; // ~20% discount
            price.innerHTML = `<span class="currency">$</span>${isYearly ? yearlyPrices[index] : monthlyPrices[index]}<span class="period">${isYearly ? '/yr' : '/mo'}</span>`;
        });
    });

    // App Preview Screen Switch
    const screenButtons = document.querySelectorAll('.screen-nav button');
    const screens = document.querySelectorAll('.screen');
    
    screenButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetScreen = button.getAttribute('data-screen');
            
            // Update active screen
            screens.forEach(screen => screen.classList.remove('active'));
            document.querySelector(`[data-screen=\"${targetScreen}\"]`).classList.add('active');
            
            // Update active button
            screenButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // Navbar Background on Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0,0,0,0.95)';
            if (body.getAttribute('data-theme') === 'light') {
                navbar.style.background = 'rgba(255,255,255,0.98)';
            }
        } else {
            navbar.style.background = 'rgba(0,0,0,0.9)';
            if (body.getAttribute('data-theme') === 'light') {
                navbar.style.background = 'rgba(255,255,255,0.95)';
            }
        }
    });

    // Feature Cards Hover Enhancement
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) rotateX(5deg)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0deg)';
        });
    });

    // Intersection Observer for Fade In Animations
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

    // Observe all sections except hero
    document.querySelectorAll('section:not(#hero)').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Form Placeholder Functionality (prevent default)
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing!');
        });
    });

    // CTA Buttons Pulse Animation
    function pulseButtons() {
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.style.animation = 'pulse 2s infinite';
        });
    }
    pulseButtons();
});

