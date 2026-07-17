document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       ✉️  EmailJS Configuration — REPLACE THESE THREE VALUES WITH YOUR OWN
       ------------------------------------------------------------------
       1. PUBLIC_KEY   → EmailJS Dashboard → Account → Public Key
       2. SERVICE_ID   → EmailJS Dashboard → Email Services → your service ID
       3. TEMPLATE_ID  → EmailJS Dashboard → Email Templates → your template ID

       Your EmailJS template should expose these variables:
         {{from_name}}    — sender's name
         {{from_email}}   — sender's email
         {{subject}}      — message subject
         {{message}}      — message body
       ========================================================================== */
    const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // 🔑 Replace with your Public Key
    const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // 📧 Replace with your Service ID
    const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // 📄 Replace with your Template ID

    // Initialise EmailJS with your public key (must run before any send call)
    emailjs.init(EMAILJS_PUBLIC_KEY);


    /* ==========================================================================
       1. Custom Cursor Execution
       ========================================================================== */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    
    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;
        
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        // Spring effect for cursor outline
        const animateCursor = () => {
            let distX = mouseX - outlineX;
            let distY = mouseY - outlineY;
            
            outlineX += distX * 0.15;
            outlineY += distY * 0.15;
            
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Expand cursor on interactive elements
        const hoverables = document.querySelectorAll('a, button, .filter-btn, .project-card, .service-card, .stat-card, .timeline-badge, .social-icon, .form-group input, .form-group textarea');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.6)';
                cursorOutline.style.borderColor = 'var(--accent-color)';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(0)';
            });
            item.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.borderColor = 'var(--cursor-color)';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }

    /* ==========================================================================
       2. Loading Screen Dismissal
       ========================================================================== */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        if (loader) {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    });

    // Fallback if load event already fired or is slow
    setTimeout(() => {
        if (loader && !loader.classList.contains('fade-out')) {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 2000);

    /* ==========================================================================
       3. Theme Toggle (Light / Dark Mode)
       ========================================================================== */
    const themeBtn = document.getElementById('theme-toggle-btn');
    const body = document.body;
    
    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                body.classList.remove('dark-theme');
                body.classList.add('light-theme');
                themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.remove('light-theme');
                body.classList.add('dark-theme');
                themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    /* ==========================================================================
       4. Sticky Header & Scroll-to-Top Button Visibility
       ========================================================================== */
    const header = document.querySelector('.header');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       5. Mobile Hamburger Navigation Menu Toggle
       ========================================================================== */
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       6. Active Navigation Highlight
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger activation near the top third
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));

    /* ==========================================================================
       7. Hero Text Typing Animation
       ========================================================================== */
    const typingSpan = document.querySelector('.typing-text');
    if (typingSpan) {
        const words = ['Technical Trainer', 'Full Stack Developer', 'MERN Stack Specialist', 'Coding Mentor'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        const type = () => {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typingSpan.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingSpan.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 150;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                // Pause at the end of word
                typingSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 500;
            }

            setTimeout(type, typingSpeed);
        };

        // Start typing loop
        setTimeout(type, 1000);
    }

    /* ==========================================================================
       8. Mouse Parallax & Floating Icons Effect
       ========================================================================== */
    const heroSection = document.getElementById('home');
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    if (heroSection && floatingIcons.length > 0 && window.innerWidth > 768) {
        heroSection.addEventListener('mousemove', (e) => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const moveX = (e.clientX - width / 2) / 30;
            const moveY = (e.clientY - height / 2) / 30;

            floatingIcons.forEach((icon, idx) => {
                // Vary speed and direction slightly per icon
                const factor = (idx + 1) * 0.4;
                icon.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
            });
        });
    }

    /* ==========================================================================
       9. Ripple Button Effect Generator
       ========================================================================== */
    const rippleButtons = document.querySelectorAll('.ripple-btn');
    
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    /* ==========================================================================
       10. Statistics Counter Animation
       ========================================================================== */
    const statCounts = document.querySelectorAll('.stat-count');
    let countersStarted = false;

    const startCounters = () => {
        statCounts.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1500; // Duration in ms
            const increment = target / (duration / 16); // ~60fps
            
            let count = 0;
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.textContent = Math.ceil(count) + (target === 100 ? '%' : '+');
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target + (target === 100 ? '%' : '+');
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.about-section');
    if (statsSection && statCounts.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    startCounters();
                    countersStarted = true;
                }
            });
        }, { threshold: 0.2 });

        statsObserver.observe(statsSection);
    }

    /* ==========================================================================
       11. Skill Progress Animations (Circular and Linear)
       ========================================================================== */
    // 11.1 Circular Progress Charts
    const circularSkills = document.querySelectorAll('.circular-skill');
    
    const animateCircularSkills = () => {
        circularSkills.forEach(skill => {
            skill.classList.add('animated');
            const percent = +skill.getAttribute('data-percent');
            const circle = skill.querySelector('circle');
            if (circle) {
                // Circumference = 2 * Math.PI * 55 = ~345.5
                const circumference = 345.5;
                const offset = circumference - (percent / 100) * circumference;
                circle.style.strokeDashoffset = offset;
            }
        });
    };

    // 11.2 Linear Progress Bars
    const progressFills = document.querySelectorAll('.progress-fill');
    const animateLinearSkills = () => {
        progressFills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width;
        });
    };

    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCircularSkills();
                    animateLinearSkills();
                }
            });
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       12. Project Sorting/Filtering
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons and add to clicked
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                    // Force re-trigger animation
                    card.style.animation = 'none';
                    card.offsetHeight; /* trigger reflow */
                    card.style.animation = null;
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    /* ==========================================================================
       13. Scroll Reveal Animations Observer
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const revealType = entry.target.getAttribute('data-reveal') || 'fade-in';
                entry.target.classList.add(`reveal-${revealType}`);
                entry.target.classList.add('reveal-active');
                // Stop observing once animation triggers
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       14. Interactive Contact Form — Real EmailJS Integration
       ------------------------------------------------------------------
       Handles form submission with:
         • Client-side field validation (empty + email format checks)
         • Loading spinner inside the submit button
         • Disabled state while sending to prevent duplicate sends
         • Async/await emailjs.send() call with try/catch error handling
         • Personalised success toast notification
         • Error toast notification with friendly message
         • Automatic form reset after successful submission
       ========================================================================== */

    // ── Utility: Show a floating toast notification ──────────────────────────
    /**
     * Creates and animates a slide-up toast at the bottom of the screen.
     * @param {string} html    - Inner HTML content of the toast
     * @param {string} bgColor - CSS background value (colour or gradient)
     * @param {number} [duration=4500] - How long (ms) to keep toast visible
     */
    const showToast = (html, bgColor, duration = 4500) => {
        const toast = document.createElement('div');
        toast.className = 'glass-card';
        Object.assign(toast.style, {
            position:     'fixed',
            bottom:       '30px',
            left:         '50%',
            transform:    'translateX(-50%) translateY(120px)',   // starts off-screen
            padding:      '1rem 2rem',
            zIndex:       '9999',
            background:   bgColor,
            border:       '1px solid rgba(255, 255, 255, 0.2)',
            color:        '#fff',
            borderRadius: '8px',
            transition:   'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
            boxShadow:    '0 8px 32px rgba(0, 0, 0, 0.3)',
            textAlign:    'center',
            maxWidth:     '90vw',
            fontSize:     '0.95rem',
        });
        toast.innerHTML = html;
        document.body.appendChild(toast);

        // Slide up into view after a short delay (allows paint)
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.style.transform = 'translateX(-50%) translateY(0)';
            });
        });

        // Slide back down and remove after the display duration
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(120px)';
            setTimeout(() => toast.remove(), 500);
        }, duration);
    };

    // ── Utility: Validate all form fields before sending ─────────────────────
    /**
     * Validates name, email, subject, and message fields.
     * @param {string} name    - Sender's name
     * @param {string} email   - Sender's email address
     * @param {string} subject - Message subject
     * @param {string} message - Message body
     * @returns {{ valid: boolean, error?: string }}
     */
    const validateForm = (name, email, subject, message) => {
        // Check no field is empty (after trimming whitespace)
        if (!name.trim())    return { valid: false, error: 'Please enter your name.' };
        if (!email.trim())   return { valid: false, error: 'Please enter your email address.' };
        if (!subject.trim()) return { valid: false, error: 'Please enter a subject.' };
        if (!message.trim()) return { valid: false, error: 'Please enter a message.' };

        // Basic email format check using a standard regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return { valid: false, error: 'Please enter a valid email address.' };
        }

        // Minimum message length (at least 10 characters)
        if (message.trim().length < 10) {
            return { valid: false, error: 'Your message is too short. Please add more detail.' };
        }

        return { valid: true };
    };

    // ── Main: Contact Form Submit Handler ─────────────────────────────────────
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            // Prevent the default browser form submission / page reload
            e.preventDefault();

            // ── Gather field values ──────────────────────────────────────────
            const nameInput    = document.getElementById('name');
            const emailInput   = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const submitBtn    = contactForm.querySelector('.submit-btn');

            const name    = nameInput.value;
            const email   = emailInput.value;
            const subject = subjectInput.value;
            const message = messageInput.value;

            // ── Client-side validation ───────────────────────────────────────
            const validation = validateForm(name, email, subject, message);
            if (!validation.valid) {
                // Show a red error toast and abort — do NOT send the email
                showToast(
                    `<i class="fas fa-exclamation-circle" style="margin-right:8px;"></i>${validation.error}`,
                    'rgba(220, 38, 38, 0.92)',  // red background
                    4000
                );
                return; // early exit — keep form data intact so user can fix it
            }

            // ── Save the original button content so we can restore it later ──
            const originalBtnHTML = submitBtn.innerHTML;

            // ── Loading state: disable button + show spinner ─────────────────
            submitBtn.disabled       = true;
            submitBtn.style.opacity  = '0.75';
            submitBtn.innerHTML      = 'Sending… <i class="fas fa-spinner fa-spin" style="margin-left:6px;"></i>';

            // ── Build the template parameters object ─────────────────────────
            // These keys MUST match the variable names in your EmailJS template:
            //   {{from_name}}, {{from_email}}, {{subject}}, {{message}}
            const templateParams = {
                from_name:  name.trim(),
                from_email: email.trim(),
                subject:    subject.trim(),
                message:    message.trim(),
            };

            try {
                // ── Send the email via EmailJS ───────────────────────────────
                // emailjs.send() returns a promise; await it to handle success/failure
                await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    templateParams
                );

                // ── SUCCESS: update button to green check ────────────────────
                submitBtn.innerHTML        = 'Sent Successfully! <i class="fas fa-check" style="margin-left:6px;"></i>';
                submitBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
                submitBtn.style.opacity    = '1';

                // Show a personalised success toast
                showToast(
                    `<strong>Thank you, ${name.trim()}! 🎉</strong><br>Your message has been sent. I'll reply soon.`,
                    'rgba(16, 185, 129, 0.92)',  // green background
                    5000
                );

                // ── Reset the form after a short delay (let user read the button) ──
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.disabled       = false;
                    submitBtn.style.opacity  = '1';
                    submitBtn.style.background = '';      // restore original gradient
                    submitBtn.innerHTML      = originalBtnHTML;
                }, 3000);

            } catch (error) {
                // ── FAILURE: log the error and show a user-friendly red toast ──
                console.error('EmailJS send failed:', error);

                // Restore the button to its original, interactive state
                submitBtn.disabled       = false;
                submitBtn.style.opacity  = '1';
                submitBtn.style.background = '';
                submitBtn.innerHTML      = originalBtnHTML;

                // Show an error toast — the form data is preserved so the user can retry
                showToast(
                    `<i class="fas fa-times-circle" style="margin-right:8px;"></i>
                     <strong>Oops! Something went wrong.</strong><br>
                     Please try again or email me directly at <u>subalakshmivj@gmail.com</u>`,
                    'rgba(220, 38, 38, 0.92)',  // red background
                    6000
                );
            }
        });
    }
});

