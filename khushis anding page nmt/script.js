// Cool Buddy - Main Script

document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for Fade-in effects
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-scroll');
    fadeElements.forEach(el => fadeObserver.observe(el));

    // Special Logic for Section 2 (Framed Moment - Micro Video)
    const momentSection = document.getElementById('moment-context');
    const framedContainer = document.querySelector('.container-framed');
    const momentVisualInner = document.querySelector('.moment-visual-inner');
    const momentVisual = document.querySelector('.moment-visual');
    const momentVideo = document.querySelector('.moment-video-replacement'); // Video tag

    // 1. Staggered Progressive Reveal & Video Focus
    const momentEntryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && framedContainer) {
                framedContainer.classList.add('visible');

                // Reveal Sequence
                const step1 = document.querySelector('.reveal-step-1');
                const step2 = document.querySelector('.reveal-step-2');
                const step3 = document.querySelector('.reveal-step-3');

                // Reveal Sequence (Hover Controlled now)

                // Step 1: Immediate visibility (Heading)
                if (step1) setTimeout(() => step1.classList.add('active-reveal'), 100);

                // Steps 2 & 3 are now triggered via CSS Hover on the container

                // Play video when visible, strictly from start
                if (momentVideo && momentVideo.tagName === 'VIDEO') {
                    momentVideo.currentTime = 0; // Reset to beginning
                    momentVideo.play().catch(e => console.log('Autoplay deferred', e));
                }
            } else {
                // Reset states on exit (optional, keeps it fresh for re-entry)
                framedContainer.querySelectorAll('.active-reveal').forEach(el => el.classList.remove('active-reveal'));
                if (momentVisual) momentVisual.classList.remove('focus-mode');

                if (momentVideo && momentVideo.tagName === 'VIDEO') {
                    momentVideo.pause();
                }
            }
        });
    }, { threshold: 0.35 }); // Trigger when ~35-40% visible

    if (momentSection) momentEntryObserver.observe(momentSection);


    // 2. Parallax & Dim on Exit
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Parallax for framed image/video
        if (momentSection && momentVisualInner) {
            const rect = momentSection.getBoundingClientRect();
            // If section is in view
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                // Parallax: Move inner content slower than scroll
                const speed = 0.05;
                const offset = (window.innerHeight - rect.top) * speed;
                momentVisualInner.style.transform = `translateY(${offset}px)`;
            }
        }

        // Dimming on Exit (Subtle 5-8% opacity feel)
        if (momentSection && momentVisual) {
            const rect = momentSection.getBoundingClientRect();
            if (rect.top < -100) {
                momentVisual.classList.add('dimmed');
            } else {
                momentVisual.classList.remove('dimmed');
            }
        }
    });


    const nav = document.getElementById('main-nav');
    const heroMedia = document.querySelector('.hero-bg-media');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Navigation toggle
        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Hero Dimming Effect
        const dimFactor = Math.max(1 - (scrollY / 700), 0.4); // Don't go black, just dim
        if (heroMedia) {
            heroMedia.style.filter = `brightness(${dimFactor})`;
        }
    });


    // Interactive Cards Logic (Section 3) - Hover & Auto-Select
    const triggerCards = document.querySelectorAll('.trigger-card');
    const triggersGrid = document.querySelector('.triggers-grid');

    if (triggerCards.length > 0 && triggersGrid) {

        const setActiveCard = (card) => {
            // Clear existing
            triggerCards.forEach(c => c.classList.remove('selected'));
            // Set new
            if (card) {
                card.classList.add('selected');
                triggersGrid.classList.add('has-focus');
            } else {
                triggersGrid.classList.remove('has-focus');
            }
        };

        // 1. Initial State: Auto-select Card 1
        setActiveCard(triggerCards[0]);

        // 2. Hover Interactions: Update focus on mouseenter
        triggerCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                setActiveCard(card);
            });
        });

        // 3. Reset to default (Card 1) when leaving the grid area
        triggersGrid.addEventListener('mouseleave', () => {
            setActiveCard(triggerCards[0]);
        });
    }

    // Context Recognition Cards Logic
    const contextCards = document.querySelectorAll('.context-card');
    const contextGrid = document.querySelector('.context-grid');

    if (contextCards.length > 0 && contextGrid) {
        const setFocus = (card) => {
            contextCards.forEach(c => c.classList.remove('selected'));
            if (card) {
                card.classList.add('selected');
                contextGrid.classList.add('has-focus');
            } else {
                contextGrid.classList.remove('has-focus');
            }
        };

        contextCards.forEach(card => {
            // Hover for desktop
            card.addEventListener('mouseenter', () => setFocus(card));
            // Tap for mobile
            card.addEventListener('click', (e) => {
                if (!card.classList.contains('selected')) {
                    e.preventDefault();
                    setFocus(card);
                }
            });
        });

        contextGrid.addEventListener('mouseleave', () => setFocus(null));
    }
    // Flagship Product Reveal Logic (Section: Product Presence)

    // Made to Touch Section Interaction Logic (State-based)
    const touchListItems = document.querySelectorAll('.touch-list-item');
    const touchImages = document.querySelectorAll('.touch-img');

    if (touchListItems.length > 0 && touchImages.length > 0) {

        function setActiveTouchState(index) {
            // Deactivate all
            touchListItems.forEach(item => item.classList.remove('active'));
            touchImages.forEach(img => img.classList.remove('active'));

            // Activate target
            if (touchListItems[index]) touchListItems[index].classList.add('active');
            if (touchImages[index]) touchImages[index].classList.add('active');
        }

        touchListItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                setActiveTouchState(index);
            });
        });
    }

    // --- SECTION 5: How It Works (Interactive Step Reveal) ---
    const howContainer = document.querySelector('.how-it-works-interactive-container');
    const stepCards = document.querySelectorAll('.how-card-interactive');
    const visualItems = document.querySelectorAll('.visual-item');
    const navDots = document.querySelectorAll('.dot-indicator');

    if (howContainer && stepCards.length > 0) {
        let currentStep = 0;

        function goToStep(index) {
            if (index === currentStep) return;

            // Remove active from previous
            stepCards[currentStep].classList.remove('active');
            visualItems[currentStep].classList.remove('active');
            navDots[currentStep].classList.remove('active');

            // Optionally pause video of current step if needed, 
            // but loop/autoplay usually feels better for crossfade.

            // Update index
            currentStep = index;

            // Add active to new
            stepCards[currentStep].classList.add('active');
            visualItems[currentStep].classList.add('active');
            navDots[currentStep].classList.add('active');

            // Ensure the video in the active item is playing
            const activeVideo = visualItems[currentStep].querySelector('video');
            if (activeVideo) {
                activeVideo.play().catch(() => { });
            }
        }

        // Card Clicks
        stepCards.forEach((card, idx) => {
            card.addEventListener('click', () => goToStep(idx));
        });

        // Dot Clicks
        navDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => goToStep(idx));
        });
    }

    // --- SECTION: Reassurance as Interface (Hybrid Interaction Phase 3) ---
    const reassuranceSection = document.querySelector('.reassurance-section');
    const reassuranceStage = document.querySelector('.reassurance-stage');
    const glowOrb = document.getElementById('glow-orb');
    const glowBloom = document.querySelector('.glow-bloom');
    const glowStates = document.querySelectorAll('.glow-state');
    const glowDots = document.querySelectorAll('.glow-dot');
    const atmosphericHeadline = document.querySelector('.reveal-atmospheric');
    const reassuranceClosing = document.querySelector('.reassurance-closing');

    if (reassuranceSection && reassuranceStage && glowOrb && glowStates.length > 0) {
        let currentGlowIndex = 0;
        let glowInterval;
        let inactivityTimeout;
        let isPaused = false;
        let hasStarted = false;

        const states = ['cooling', 'adjustment', 'complete', 'refill'];
        const cycleDuration = 2800; // ~2.8 seconds state duration
        const resumeDelay = 8000;   // Resume after 8s of inactivity

        function updateGlowState(index) {
            // Update Index
            currentGlowIndex = index;

            // Update Text States
            glowStates.forEach(s => s.classList.remove('active'));
            glowStates[index].classList.add('active');

            // Update Dots
            glowDots.forEach(d => d.classList.remove('active'));
            if (glowDots[index]) glowDots[index].classList.add('active');

            // Update Orb and Bloom Color
            const stateClass = states[index];
            glowOrb.className = 'glow-orb ' + stateClass;
            if (glowBloom) glowBloom.className = 'glow-bloom ' + stateClass;

            // Fade in supporting line
            if (reassuranceClosing) {
                reassuranceClosing.style.opacity = '1';
            }
        }

        function startGlowCycle() {
            if (glowInterval) clearInterval(glowInterval);
            glowInterval = setInterval(() => {
                if (!isPaused) {
                    currentGlowIndex = (currentGlowIndex + 1) % glowStates.length;
                    updateGlowState(currentGlowIndex);
                }
            }, cycleDuration);
        }

        let lastClickTime = 0;

        function handleManualInteraction(index) {
            isPaused = true;
            lastClickTime = Date.now();
            updateGlowState(index);

            // Clear existing resume timeout
            if (inactivityTimeout) clearTimeout(inactivityTimeout);

            // Set timeout to resume auto-cycle
            inactivityTimeout = setTimeout(() => {
                isPaused = false;
                inactivityTimeout = null;
            }, resumeDelay);
        }

        // --- SECTION: FAQ Accordion ---
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all items
                faqItems.forEach(faqItem => {
                    faqItem.classList.remove('active');
                });

                // Toggle clicked item (only if it wasn't already active)
                // This ensures one-at-a-time and allows closing if desired
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });

        // --- REFINEMENT: Fade-in Observer ---
        const vpObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasStarted) {
                    hasStarted = true;
                    setTimeout(() => {
                        if (atmosphericHeadline) atmosphericHeadline.classList.add('revealed');
                        updateGlowState(0);
                        startGlowCycle();
                    }, 1000);
                }
            });
        }, { threshold: 0.2 });

        vpObserver.observe(reassuranceSection);

        // Dot Clicks
        glowDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => handleManualInteraction(idx));
        });

        // Pause on Hover (Standard Pause)
        reassuranceStage.addEventListener('mouseenter', () => { isPaused = true; });
        reassuranceStage.addEventListener('mouseleave', () => {
            // Only unpause if we aren't waiting for the inactivity timer from a click
            if (!inactivityTimeout || (Date.now() - lastClickTime > resumeDelay)) {
                isPaused = false;
            }
        });
    }
});
