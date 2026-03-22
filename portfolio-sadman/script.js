/**
 * ====================================================
 * SADMAN AHMED - ML ENGINEER PORTFOLIO
 * Version: 3.0.0
 * Author: Sadman Ahmed
 * Description: Complete JavaScript functionality for portfolio website
 * Last Updated: 2026
 * ====================================================
 */

(function() {
    'use strict';

    // ==================== GLOBAL VARIABLES & CONFIG ====================
    const CONFIG = {
        cursorSpeed: {
            ring1: 0.25,
            ring2: 0.18,
            ring3: 0.12,
            scan: 0.22
        },
        typingWords: ['ML Engineer', 'Data Scientist', 'AI Enthusiast', 'Problem Solver'],
        scrollOffset: 80,
        mobileBreakpoint: 768,
        notificationDuration: 3000
    };

    // ==================== DOM CACHE ====================
    const DOM = {
        // Navigation
        navbar: document.querySelector('.navbar'),
        menuBtn: document.querySelector('.menu-btn'),
        navLinksContainer: document.querySelector('.nav-links'),
        navLinks: document.querySelectorAll('.nav-links a'),
        
        // Sections
        sections: document.querySelectorAll('section'),
        
        // Hero
        typingText: document.querySelector('.typing-text'),
        highlight: document.querySelector('.highlight'),
        
        // Cursor Elements
        cursorDot: document.querySelector('.cursor-dot'),
        ring1: document.querySelector('.holo-ring-1'),
        ring2: document.querySelector('.holo-ring-2'),
        ring3: document.querySelector('.holo-ring-3'),
        scanLine: document.querySelector('.holo-scan-line'),
        
        // UI Elements
        backToTop: document.querySelector('.back-to-top'),
        contactForm: document.getElementById('contactForm'),
        
        // Contact items for copy functionality
        contactItems: document.querySelectorAll('.contact-item, .info-item')
    };

    // ==================== UTILITY FUNCTIONS ====================
    
    /**
     * Debounce function to limit function calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} Debounced function
     */
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    /**
     * Throttle function to limit function calls
     * @param {Function} func - Function to throttle
     * @param {number} limit - Limit time in milliseconds
     * @returns {Function} Throttled function
     */
    const throttle = (func, limit) => {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    /**
     * Check if element exists in DOM
     * @param {HTMLElement} element - Element to check
     * @returns {boolean} True if element exists
     */
    const elementExists = (element) => element !== null && element !== undefined;

    /**
     * Safe console logging (only in development)
     * @param {string} message - Message to log
     * @param {string} type - Log type
     */
    const log = (message, type = 'log') => {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console[type](`[Portfolio] ${message}`);
        }
    };

    // ==================== CURSOR EFFECT ====================
    const initCursor = () => {
        // Check if cursor elements exist
        if (!elementExists(DOM.cursorDot)) {
            log('Cursor elements not found', 'warn');
            return;
        }

        log('Initializing futuristic cursor...');

        const isMobile = window.matchMedia(`(max-width: ${CONFIG.mobileBreakpoint}px)`).matches;

        // Disable cursor on mobile
        if (isMobile) {
            log('Mobile device detected - cursor disabled');
            const cursorElements = [DOM.cursorDot, DOM.ring1, DOM.ring2, DOM.ring3, DOM.scanLine];
            cursorElements.forEach(el => {
                if (el) el.style.display = 'none';
            });
            return;
        }

        log('Desktop device detected - cursor activated');

        // Hide futuristic grid (as per CSS)
        const grid = document.querySelector('.futuristic-grid');
        if (grid) {
            grid.style.display = 'none';
        }

        // Show cursor elements
        const cursorElements = [DOM.cursorDot, DOM.ring1, DOM.ring2, DOM.ring3, DOM.scanLine];
        cursorElements.forEach(el => {
            if (el) {
                el.style.display = 'block';
                el.style.opacity = '1';
                el.style.visibility = 'visible';
            }
        });

        // Mouse position tracking
        let mouseX = 0, mouseY = 0;
        let ring1X = 0, ring1Y = 0;
        let ring2X = 0, ring2Y = 0;
        let ring3X = 0, ring3Y = 0;
        let scanX = 0, scanY = 0;

        // Mouse move event
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (DOM.cursorDot) {
                DOM.cursorDot.style.left = `${mouseX}px`;
                DOM.cursorDot.style.top = `${mouseY}px`;
            }

            // Random effects (only 5% chance)
            if (Math.random() > 0.95) createDigitalDot(mouseX, mouseY);
            if (Math.random() > 0.97) createGlitchParticle(mouseX, mouseY);
        });

        // Animation loop
        function animateCursor() {
            if (DOM.ring1) {
                ring1X += (mouseX - ring1X) * CONFIG.cursorSpeed.ring1;
                ring1Y += (mouseY - ring1Y) * CONFIG.cursorSpeed.ring1;
                DOM.ring1.style.left = `${ring1X}px`;
                DOM.ring1.style.top = `${ring1Y}px`;
            }

            if (DOM.ring2) {
                ring2X += (mouseX - ring2X) * CONFIG.cursorSpeed.ring2;
                ring2Y += (mouseY - ring2Y) * CONFIG.cursorSpeed.ring2;
                DOM.ring2.style.left = `${ring2X}px`;
                DOM.ring2.style.top = `${ring2Y}px`;
            }

            if (DOM.ring3) {
                ring3X += (mouseX - ring3X) * CONFIG.cursorSpeed.ring3;
                ring3Y += (mouseY - ring3Y) * CONFIG.cursorSpeed.ring3;
                DOM.ring3.style.left = `${ring3X}px`;
                DOM.ring3.style.top = `${ring3Y}px`;
            }

            if (DOM.scanLine) {
                scanX += (mouseX - scanX) * CONFIG.cursorSpeed.scan;
                scanY += (mouseY - scanY) * CONFIG.cursorSpeed.scan;
                DOM.scanLine.style.left = `${scanX}px`;
                DOM.scanLine.style.top = `${scanY}px`;
            }

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .btn, .project-card, .btn-github');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (DOM.ring1) {
                    DOM.ring1.style.width = '50px';
                    DOM.ring1.style.height = '50px';
                    DOM.ring1.style.borderColor = '#ff00c8';
                }
            });

            el.addEventListener('mouseleave', () => {
                if (DOM.ring1) {
                    DOM.ring1.style.width = '40px';
                    DOM.ring1.style.height = '40px';
                    DOM.ring1.style.borderColor = 'rgba(0, 255, 249, 0.8)';
                }
            });
        });

        // Mouse leave/enter events
        document.addEventListener('mouseleave', () => {
            cursorElements.forEach(el => {
                if (el) el.style.opacity = '0';
            });
        });

        document.addEventListener('mouseenter', () => {
            if (DOM.cursorDot) DOM.cursorDot.style.opacity = '1';
            if (DOM.ring1) DOM.ring1.style.opacity = '0.8';
            if (DOM.ring2) DOM.ring2.style.opacity = '0.8';
            if (DOM.ring3) DOM.ring3.style.opacity = '0.8';
            if (DOM.scanLine) DOM.scanLine.style.opacity = '0.6';
        });
    };

    // ==================== CURSOR EFFECT HELPERS ====================
    
    /**
     * Create digital dot effect
     * @param {number} x - X position
     * @param {number} y - Y position
     */
    const createDigitalDot = (x, y) => {
        const dot = document.createElement('div');
        dot.className = 'digital-dot';
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        
        const offsetX = (Math.random() - 0.5) * 30;
        const offsetY = (Math.random() - 0.5) * 30;
        dot.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 800);
    };

    /**
     * Create glitch particle effect
     * @param {number} x - X position
     * @param {number} y - Y position
     */
    const createGlitchParticle = (x, y) => {
        const glitch = document.createElement('div');
        glitch.className = 'glitch-particle';
        glitch.style.left = `${x}px`;
        glitch.style.top = `${y}px`;
        
        const scale = 0.5 + Math.random() * 1.5;
        glitch.style.transform = `scale(${scale})`;
        
        document.body.appendChild(glitch);
        setTimeout(() => glitch.remove(), 600);
    };

    // ==================== NAVBAR SCROLL EFFECT ====================
    const initNavbarScroll = () => {
        if (!elementExists(DOM.navbar)) return;

        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 50) {
                DOM.navbar.classList.add('scrolled');
            } else {
                DOM.navbar.classList.remove('scrolled');
            }
        }, 100));
    };

    // ==================== BACK TO TOP BUTTON ====================
    const initBackToTop = () => {
        if (!elementExists(DOM.backToTop)) return;

        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 500) {
                DOM.backToTop.classList.add('show');
            } else {
                DOM.backToTop.classList.remove('show');
            }
        }, 100));

        DOM.backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    };

    // ==================== ACTIVE LINK HIGHLIGHTING ====================
    const initActiveLinks = () => {
        if (!DOM.sections.length || !DOM.navLinks.length) return;

        window.addEventListener('scroll', throttle(() => {
            let current = '';
            const scrollPosition = window.scrollY + CONFIG.scrollOffset + 100;

            DOM.sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    current = section.getAttribute('id');
                }
            });

            DOM.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }, 100));
    };

    // ==================== MOBILE MENU TOGGLE ====================
    const initMobileMenu = () => {
        if (!elementExists(DOM.menuBtn) || !elementExists(DOM.navLinksContainer)) return;

        DOM.menuBtn.addEventListener('click', () => {
            const isActive = DOM.navLinksContainer.classList.toggle('active');
            const icon = DOM.menuBtn.querySelector('i');
            
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
            
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
        });

        DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                DOM.navLinksContainer.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                const icon = DOM.menuBtn?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    };

    // ==================== TYPING EFFECT ====================
    const initTypingEffect = () => {
        if (!elementExists(DOM.typingText)) return;

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingTimeout;

        function typeEffect() {
            const currentWord = CONFIG.typingWords[wordIndex];
            
            if (isDeleting) {
                DOM.typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                DOM.typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingTimeout = setTimeout(typeEffect, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % CONFIG.typingWords.length;
                typingTimeout = setTimeout(typeEffect, 500);
            } else {
                typingTimeout = setTimeout(typeEffect, isDeleting ? 50 : 100);
            }
        }

        setTimeout(typeEffect, 1000);

        // Cleanup
        window.addEventListener('beforeunload', () => {
            if (typingTimeout) clearTimeout(typingTimeout);
        });
    };

    // ==================== SMOOTH SCROLLING ====================
    const initSmoothScroll = () => {
        DOM.navLinks.forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = anchor.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - CONFIG.scrollOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ==================== NOTIFICATION SYSTEM ====================
    const notificationSystem = {
        show(message, type = 'success') {
            // Remove existing notifications
            document.querySelectorAll('.notification').forEach(notif => notif.remove());

            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            notification.setAttribute('role', 'alert');

            const colors = {
                success: '#10b981',
                error: '#ef4444',
                warning: '#f59e0b',
                info: '#3b82f6'
            };

            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${colors[type] || colors.success};
                color: white;
                padding: 1rem 2rem;
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                z-index: 9999;
                animation: slideInRight 0.3s ease forwards;
                font-weight: 500;
                max-width: 300px;
            `;

            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(() => notification.remove(), 300);
            }, CONFIG.notificationDuration);
        }
    };

    // ==================== FORM HANDLING ====================
    const initForm = () => {
        if (!elementExists(DOM.contactForm)) return;

        DOM.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(DOM.contactForm);
            const data = Object.fromEntries(formData);

            if (!validateForm(data)) {
                notificationSystem.show('Please fill all required fields correctly!', 'error');
                return;
            }

            const submitBtn = DOM.contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            try {
                // Replace with your actual form endpoint (Formspree, Getform, etc.)
                // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(data)
                // });
                
                // Simulate API call for now
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                notificationSystem.show('Message sent successfully!', 'success');
                DOM.contactForm.reset();
            } catch (error) {
                notificationSystem.show('Something went wrong! Please try again.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    };

    /**
     * Validate form data
     * @param {Object} data - Form data object
     * @returns {boolean} True if valid
     */
    const validateForm = (data) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const nameRegex = /^[a-zA-Z\s]{2,30}$/;

        return data.name && nameRegex.test(data.name) && 
               data.email && emailRegex.test(data.email) && 
               data.message && data.message.length >= 10;
    };

    // ==================== INTERSECTION OBSERVER ====================
    const initIntersectionObserver = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');

                    if (entry.target.classList.contains('stat-item')) {
                        const statNumber = entry.target.querySelector('.stat-number');
                        if (statNumber && !statNumber.classList.contains('animated')) {
                            animateNumber(statNumber);
                        }
                    }

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

        const elementsToObserve = document.querySelectorAll(
            '.project-card, .skill-category, .publication-card, .stat-item, .timeline-item'
        );
        
        elementsToObserve.forEach(el => {
            if (el) observer.observe(el);
        });
    };

    /**
     * Animate numbers in stat items
     * @param {HTMLElement} element - Element containing number
     */
    const animateNumber = (element) => {
        if (!element || element.classList.contains('animated')) return;

        const target = parseInt(element.innerText.replace(/[^0-9]/g, ''));
        if (isNaN(target) || target === 0) return;

        let count = 0;
        element.classList.add('animated');

        const timer = setInterval(() => {
            count += target / 125;
            if (count >= target) {
                element.innerText = target + (element.innerText.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.innerText = Math.floor(count) + (element.innerText.includes('+') ? '+' : '');
            }
        }, 16);
    };

    // ==================== SCROLL PROGRESS BAR ====================
    const initProgressBar = () => {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(135deg, #10b981, #3b82f6, #8b5cf6);
            z-index: 10001;
            transition: width 0.1s ease;
            box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3);
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', throttle(() => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        }, 50));
    };

    // ==================== RESIZE HANDLER ====================
    const initResizeHandler = () => {
        window.addEventListener('resize', debounce(() => {
            if (window.innerWidth > CONFIG.mobileBreakpoint && DOM.navLinksContainer?.classList.contains('active')) {
                DOM.navLinksContainer.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                const icon = DOM.menuBtn?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }, 250));
    };

    // ==================== COPY EMAIL FUNCTIONALITY ====================
    const initCopyEmail = () => {
        DOM.contactItems.forEach(item => {
            if (item.querySelector('.fa-envelope, .fa-envelope-o')) {
                item.addEventListener('click', async () => {
                    const emailElement = item.querySelector('p, .info-value, a[href^="mailto:"]');
                    let email = '';
                    
                    if (emailElement) {
                        if (emailElement.tagName === 'A') {
                            email = emailElement.getAttribute('href').replace('mailto:', '');
                        } else {
                            email = emailElement.textContent;
                        }
                    }
                    
                    if (!email || !email.includes('@')) return;
                    
                    try {
                        await navigator.clipboard.writeText(email.trim());
                        notificationSystem.show('Email copied to clipboard!', 'success');
                    } catch {
                        notificationSystem.show('Failed to copy email!', 'error');
                    }
                });
                
                item.style.cursor = 'pointer';
                item.setAttribute('title', 'Click to copy email');
            }
        });
    };

    // ==================== ADD CSS ANIMATIONS ====================
    const addCSSAnimations = () => {
        // Check if animations already exist
        if (document.querySelector('#portfolio-animations')) return;

        const style = document.createElement('style');
        style.id = 'portfolio-animations';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }
            
            .animated {
                animation: fadeInUp 0.6s ease forwards;
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .notification {
                transition: all 0.3s ease;
            }
        `;
        document.head.appendChild(style);
    };

    // ==================== PRELOADER / INIT LOG ====================
    const initLog = () => {
        console.log('%c┌─────────────────────────────────────────┐', 'color: #10b981');
        console.log('%c│   🚀 SADMAN AHMED - ML ENGINEER        │', 'color: #10b981; font-weight: bold');
        console.log('%c│   📊 Version: 3.0.0                    │', 'color: #3b82f6');
        console.log('%c│   🌐 Portfolio Loaded Successfully     │', 'color: #8b5cf6');
        console.log('%c│   📅 ' + new Date().toLocaleDateString() + '                        │', 'color: #94a3b8');
        console.log('%c└─────────────────────────────────────────┘', 'color: #10b981');
    };

    // ==================== ERROR HANDLER ====================
    const initErrorHandler = () => {
        window.addEventListener('error', (e) => {
            log(`Error: ${e.message} at ${e.filename}:${e.lineno}`, 'error');
        });

        window.addEventListener('unhandledrejection', (e) => {
            log(`Unhandled Promise Rejection: ${e.reason}`, 'error');
        });
    };

    // ==================== INITIALIZE ALL FUNCTIONS ====================
    const init = () => {
        log('Initializing portfolio...');
        
        try {
            // Initialize all modules
            initCursor();
            initNavbarScroll();
            initBackToTop();
            initActiveLinks();
            initMobileMenu();
            initTypingEffect();
            initSmoothScroll();
            initForm();
            initIntersectionObserver();
            initProgressBar();
            initResizeHandler();
            initCopyEmail();
            addCSSAnimations();
            initErrorHandler();
            
            log('All modules initialized successfully');
        } catch (error) {
            log(`Initialization error: ${error.message}`, 'error');
        }

        // Window load event
        window.addEventListener('load', initLog);
    };

    // Start everything when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
