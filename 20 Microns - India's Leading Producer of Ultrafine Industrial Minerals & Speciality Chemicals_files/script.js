/* =========================================
   20 MICRONS - MODERN WEBSITE JAVASCRIPT
   Premium Interactive Animations & Features
   ========================================= */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMegaMenu(); // Initialize mega menu
    initScrollAnimations();
    initCounters();
    initAnimatedWords();
    initFormValidation();
    initScrollToTop();
    initSmoothScroll();
    initParallaxEffect();
    initCardAnimations();
    initCardHoverEffects();
    initIndustriesSlider();
    initValuesParallax();
    initInnovationParallax();
    initStickyContactForm();
    initStickyScrollStack(); // Initialize sticky scroll stacking effect
    
    // Premium Hero Section Initializations
    initHeroParticles();
    initHeroMagneticButtons();
    initHeroLoadedState();
    initMouseFollowEffect();
    initHeroVideoParallax();
    
    // About Section Interactions
    initAboutSection();
    initScrollReveal();
    initStatCounters();
    
    // NEW: Premium Modern Features (2024-2025)
    initScrollProgressBar();
    initMagneticElements();
    initPremiumCardEffects();
    initEnhancedFocusStates();
    initSectionParallax();
    initStickyPanels();
});

// ===== SECTION PARALLAX (for elements with data-parallax-speed) =====
function initSectionParallax() {
    const elements = document.querySelectorAll('[data-parallax-speed]');
    if (!elements.length) return;

    let ticking = false;
    function update() {
        elements.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.2;
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight && rect.bottom > 0) {
                const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
                const offset = (progress - 0.5) * speed * 120; // tuned multiplier
                el.style.transform = `translate3d(0, ${offset}px, 0)`;
            }
        });
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });

    // initial
    update();
}

// ===== STICKY PANELS ENHANCER =====
function initStickyPanels() {
    const panels = document.querySelectorAll('.sticky-panel');
    if (!panels.length) return;

    panels.forEach(panel => {
        // create sentinel above the panel
        const sentinel = document.createElement('div');
        sentinel.className = 'sticky-sentinel';
        panel.parentNode.insertBefore(sentinel, panel);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    panel.classList.add('is-stuck');
                } else {
                    panel.classList.remove('is-stuck');
                }
            });
        }, { root: null, threshold: [0], rootMargin: '-120px 0px 0px 0px' });

        observer.observe(sentinel);
    });
}

// ===== HOMEPAGE HERO VIDEO =====
function initHeroVideoParallax() {
    const heroVideo = document.getElementById('heroVideo');
    const heroSection = document.querySelector('.hero');
    const videoWrapper = document.querySelector('.hero-video-wrapper');
    if (!heroVideo || !heroSection) return;

    const videoSource = heroVideo.querySelector('source');
    let heroVisible = true;
    let playPending = false;
    let recoveryAttempts = 0;
    let stationaryChecks = 0;
    let lastPosition = heroVideo.currentTime;
    function syncVideoGeometry() {
        if (!videoWrapper || !heroVideo.videoWidth || !heroVideo.videoHeight) return;
        const ratio = heroVideo.videoWidth / heroVideo.videoHeight;
        videoWrapper.style.setProperty('--hero-video-ratio', ratio.toFixed(6));
        videoWrapper.style.setProperty('--hero-video-inverse-ratio', (1 / ratio).toFixed(6));
        const navbar = document.getElementById('navbar');
        if (navbar) heroSection.style.setProperty('--home-nav-offset', Math.ceil(navbar.getBoundingClientRect().height) + 'px');
    }
    function syncPlayback() {
        if (!heroVisible || document.hidden) {
            heroVideo.pause();
            return;
        }
        if (heroVideo.paused && !playPending) {
            playPending = true;
            const request = heroVideo.play();
            if (request && typeof request.then === 'function') {
                request.then(function () { playPending = false; }, function () { playPending = false; });
            } else {
                playPending = false;
            }
        }
    }
    function recoverVideo() {
        if (videoWrapper) videoWrapper.classList.remove('video-playing');
        if (!videoSource || recoveryAttempts >= 2) {
            if (videoWrapper) videoWrapper.classList.add('video-fallback');
            return;
        }
        recoveryAttempts++;
        const freshUrl = new URL(videoSource.src, document.baseURI);
        freshUrl.searchParams.set('reload', Date.now() + '-' + recoveryAttempts);
        videoSource.src = freshUrl.href;
        playPending = false;
        heroVideo.load();
    }
    const observer = new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        syncPlayback();
    }, { threshold: 0.05 });
    observer.observe(heroSection);
    document.addEventListener('visibilitychange', syncPlayback);
    heroVideo.addEventListener('canplay', syncPlayback);
    heroVideo.addEventListener('loadedmetadata', syncVideoGeometry);
    window.addEventListener('resize', syncVideoGeometry, { passive: true });
    heroVideo.addEventListener('playing', function () {
        stationaryChecks = 0;
        lastPosition = heroVideo.currentTime;
        if (videoWrapper) {
            videoWrapper.classList.remove('video-fallback');
            videoWrapper.classList.add('video-playing');
        }
    });
    heroVideo.addEventListener('error', recoverVideo);
    window.setInterval(function () {
        if (!heroVisible || document.hidden) {
            stationaryChecks = 0;
            lastPosition = heroVideo.currentTime;
            return;
        }
        if (Math.abs(heroVideo.currentTime - lastPosition) > 0.1) {
            stationaryChecks = 0;
        } else if (++stationaryChecks >= 3) {
            stationaryChecks = 0;
            recoverVideo();
        }
        lastPosition = heroVideo.currentTime;
    }, 6000);
    syncPlayback();
    syncVideoGeometry();
}

// ===== PREMIUM HERO PARTICLE SYSTEM (PERFORMANCE OPTIMIZED) =====
function initHeroParticles() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    if (window.innerWidth < 1024 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    let heroVisible = false;
    let lastFrame = 0;
    let mouseX = 0;
    let mouseY = 0;
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = canvas.parentElement.offsetHeight || window.innerHeight * 0.95;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Particle class
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = `rgba(127, 166, 155, ${this.opacity})`;
        }
        
        update() {
            // Mouse interaction
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 180) {
                const force = (180 - distance) / 180;
                this.x -= (dx / distance) * force * 2.5;
                this.y -= (dy / distance) * force * 2.5;
            }
            
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Boundary check
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            
        }
    }
    
    // Create particles (reduced count for performance)
    const particleCount = Math.min(28, Math.floor(window.innerWidth / 45));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Draw connections between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.2;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(127, 166, 155, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate(timestamp) {
        if (timestamp - lastFrame < 33) {
            animationId = requestAnimationFrame(animate);
            return;
        }
        lastFrame = timestamp;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        drawConnections();
        animationId = requestAnimationFrame(animate);
    }
    
    // Only animate when hero is visible
    const hero = document.querySelector('.hero');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            heroVisible = entry.isIntersecting;
            if (heroVisible && !document.hidden && !animationId) {
                animationId = requestAnimationFrame(animate);
            } else {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        });
    }, { threshold: 0.1 });
    
    if (hero) {
        observer.observe(hero);
    }
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
            animationId = null;
        } else if (heroVisible && !animationId) {
            animationId = requestAnimationFrame(animate);
        }
    });
}

// ===== MAGNETIC BUTTON EFFECT =====
function initHeroMagneticButtons() {
    const magneticButtons = document.querySelectorAll('.btn-magnetic');
    
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    
    // Magnetic effect for stat items
    const magneticStats = document.querySelectorAll('[data-magnetic]');
    
    magneticStats.forEach(stat => {
        stat.addEventListener('mousemove', (e) => {
            const rect = stat.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            stat.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px) translateY(-5px)`;
        });
        
        stat.addEventListener('mouseleave', () => {
            stat.style.transform = 'translate(0, 0)';
        });
    });
}

// ===== HERO PARALLAX ELEMENTS =====
function initHeroParallaxElements() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const floatingElements = document.querySelectorAll('.floating-shape');
    const blobs = document.querySelectorAll('.gradient-blob');
    
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const moveX = (clientX - centerX) / centerX;
        const moveY = (clientY - centerY) / centerY;
        
        floatingElements.forEach((el, index) => {
            const speed = (index + 1) * 10;
            el.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
        });
        
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 20;
            blob.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
        });
    });
}

// ===== HERO LOADED STATE =====
function initHeroLoadedState() {
    const hero = document.querySelector('.hero');
    if (hero) {
        setTimeout(() => {
            hero.classList.add('loaded');
        }, 100);
    }
}

// ===== MOUSE FOLLOW EFFECT FOR HERO =====
function initMouseFollowEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Create cursor follower
    const follower = document.createElement('div');
    follower.className = 'hero-cursor-follower';
    follower.innerHTML = '<div class="follower-inner"></div><div class="follower-dot"></div>';
    hero.appendChild(follower);
    
    // Add styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .hero-cursor-follower {
            position: fixed;
            width: 50px;
            height: 50px;
            pointer-events: none;
            z-index: 100;
            transition: transform 0.15s ease-out, opacity 0.3s ease;
            opacity: 0;
        }
        
        .hero-cursor-follower.active {
            opacity: 1;
        }
        
        .follower-inner {
            width: 100%;
            height: 100%;
            border: 1px solid rgba(127, 166, 155, 0.5);
            border-radius: 50%;
            transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }
        
        .follower-dot {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 6px;
            height: 6px;
            background: var(--primary-color);
            border-radius: 50%;
            box-shadow: 0 0 15px rgba(127, 166, 155, 0.6);
        }
        
        .hero-cursor-follower.hovering .follower-inner {
            transform: scale(1.5);
            border-color: var(--primary-color);
            background: rgba(127, 166, 155, 0.1);
        }
        
        .hero-cursor-follower.hovering .follower-dot {
            transform: translate(-50%, -50%) scale(0);
        }
    `;
    document.head.appendChild(style);
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    hero.addEventListener('mouseenter', () => {
        follower.classList.add('active');
    });
    
    hero.addEventListener('mouseleave', () => {
        follower.classList.remove('active');
    });
    
    hero.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Smooth follow animation
    function animateFollower() {
        followerX += (mouseX - followerX - 25) * 0.1;
        followerY += (mouseY - followerY - 25) * 0.1;
        
        follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
        requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Hover effect on interactive elements
    const interactiveElements = hero.querySelectorAll('a, button, .stat-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            follower.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            follower.classList.remove('hovering');
        });
    });
}

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavigationQuery = window.matchMedia('(max-width: 900px)');
    const currentPath = window.location.pathname.split('/').pop() || 'index.php';
    const sectionNavLinks = Array.from(navLinks)
        .map(link => {
            const href = link.getAttribute('href') || '';
            if (!href.includes('#')) {
                return null;
            }

            const parts = href.split('#');
            const linkPath = parts[0];
            const hash = parts[1];
            const isSamePage = linkPath === '' || linkPath === currentPath;

            if (!isSamePage || !hash) {
                return null;
            }

            return { link, hash };
        })
        .filter(Boolean);

    if (!navbar || !navMenu) return;

    function syncMobileNavigationHeight() {
        const height = Math.max(52, Math.ceil(navbar.getBoundingClientRect().height));
        document.documentElement.style.setProperty('--mobile-nav-height', height + 'px');
    }

    function closeNestedMobileMenus() {
        navMenu.querySelectorAll('.nav-item-mega.mega-menu-open').forEach(function (item) {
            item.classList.remove('mega-menu-open');
            const trigger = item.querySelector(':scope > .nav-link');
            const menu = item.querySelector(':scope > .mega-menu');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
            if (menu) {
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
                menu.style.pointerEvents = 'none';
            }
        });
    }

    function setMobileNavigation(opening, options) {
        const settings = options || {};
        navMenu.classList.toggle('active', opening);
        if (navToggle) {
            navToggle.classList.toggle('active', opening);
            navToggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
            navToggle.setAttribute('aria-label', opening ? 'Close navigation menu' : 'Open navigation menu');
        }
        document.body.classList.toggle('mobile-navigation-open', opening);
        if (opening) {
            syncMobileNavigationHeight();
            navMenu.scrollTop = 0;
        } else {
            closeNestedMobileMenus();
            if (settings.restoreFocus && navToggle) navToggle.focus();
        }
        document.dispatchEvent(new CustomEvent('mobile-navigation-change', { detail: { open: opening } }));
    }
    
    // Scroll effect for navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const opening = !navMenu.classList.contains('active');
            setMobileNavigation(opening);
        });
    }
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const mobileMegaTrigger = window.matchMedia('(max-width: 900px)').matches && link.parentElement && link.parentElement.classList.contains('nav-item-mega');
            if (mobileMegaTrigger) return;
            setMobileNavigation(false);
        });
    });

    // Links inside an expanded mobile mega menu should close the drawer before
    // navigation, while tab buttons remain interactive inside the drawer.
    navMenu.addEventListener('click', function (event) {
        const link = event.target.closest('a');
        if (!link || link.classList.contains('nav-link') || !mobileNavigationQuery.matches) return;
        setMobileNavigation(false);
    });

    document.addEventListener('keydown', function (event) {
        if (!mobileNavigationQuery.matches || !navMenu.classList.contains('active')) return;

        if (event.key === 'Escape') {
            const expanded = navMenu.querySelector('.nav-item-mega.mega-menu-open');
            if (expanded) {
                const trigger = expanded.querySelector(':scope > .nav-link');
                const menu = expanded.querySelector(':scope > .mega-menu');
                expanded.classList.remove('mega-menu-open');
                if (trigger) {
                    trigger.setAttribute('aria-expanded', 'false');
                    trigger.focus();
                }
                if (menu) {
                    menu.style.opacity = '0';
                    menu.style.visibility = 'hidden';
                    menu.style.pointerEvents = 'none';
                }
            } else {
                setMobileNavigation(false, { restoreFocus: true });
            }
            event.preventDefault();
            return;
        }

        if (event.key === 'Tab') {
            const focusable = Array.from(navMenu.querySelectorAll(
                'a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )).filter(function (element) {
                return element.getClientRects().length > 0 && !element.closest('[hidden]');
            });
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                last.focus();
                event.preventDefault();
            } else if (!event.shiftKey && document.activeElement === last) {
                first.focus();
                event.preventDefault();
            }
        }
    });

    function handleNavigationViewportChange() {
        syncMobileNavigationHeight();
        if (!mobileNavigationQuery.matches && navMenu.classList.contains('active')) {
            setMobileNavigation(false);
        }
    }

    syncMobileNavigationHeight();
    window.addEventListener('resize', handleNavigationViewportChange, { passive: true });
    window.addEventListener('orientationchange', syncMobileNavigationHeight, { passive: true });
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    if (sectionNavLinks.length) {
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            
            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.getAttribute('id');
                
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    sectionNavLinks.forEach(item => {
                        item.link.classList.remove('active');
                    });

                    const activeSectionLink = sectionNavLinks.find(item => item.hash === sectionId);
                    if (activeSectionLink) {
                        activeSectionLink.link.classList.add('active');
                    }
                }
            });
        });
    }
}

// ===== MEGA MENU FUNCTIONALITY =====
function initMegaMenu() {
    const megaMenuItems = document.querySelectorAll('.nav-item-mega');
    const navbar = document.getElementById('navbar');
    let activeMenu = null;
    let menuTimeout = null;

    if (!navbar || !megaMenuItems.length) return;

    function closeMenu(megaMenu) {
        if (!megaMenu) return;
        const item = megaMenu.closest('.nav-item-mega');
        const trigger = item ? item.querySelector(':scope > .nav-link') : null;
        megaMenu.style.opacity = '0';
        megaMenu.style.visibility = 'hidden';
        megaMenu.style.pointerEvents = 'none';
        if (item) item.classList.remove('mega-menu-open');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        if (activeMenu === megaMenu) activeMenu = null;
    }

    function openMenu(item, megaMenu) {
        clearTimeout(menuTimeout);
        updateMegaMenuPosition();

        if (activeMenu && activeMenu !== megaMenu) closeMenu(activeMenu);

        const trigger = item.querySelector(':scope > .nav-link');
        activeMenu = megaMenu;
        item.classList.add('mega-menu-open');
        megaMenu.style.opacity = '1';
        megaMenu.style.visibility = 'visible';
        megaMenu.style.pointerEvents = 'auto';
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
    }

    function scheduleClose(megaMenu) {
        clearTimeout(menuTimeout);
        menuTimeout = setTimeout(function () { closeMenu(megaMenu); }, 420);
    }
    
    // Function to update mega menu position based on navbar state
    function updateMegaMenuPosition() {
        const topPosition = Math.round(navbar.getBoundingClientRect().bottom);
        
        megaMenuItems.forEach(item => {
            const megaMenu = item.querySelector('.mega-menu');
            if (megaMenu) {
                megaMenu.style.top = `${topPosition}px`;
                megaMenu.style.setProperty('--mega-menu-available-height', `${Math.max(180, window.innerHeight - topPosition)}px`);
            }
        });
    }
    
    // Update position on init
    updateMegaMenuPosition();
    
    // Update position on scroll
    window.addEventListener('scroll', () => {
        requestAnimationFrame(updateMegaMenuPosition);
    }, { passive: true });
    
    // Update position on resize
    window.addEventListener('resize', () => {
        requestAnimationFrame(updateMegaMenuPosition);
    }, { passive: true });
    
    megaMenuItems.forEach(item => {
        const megaMenu = item.querySelector('.mega-menu');
        const trigger = item.querySelector(':scope > .nav-link');
        
        if (!megaMenu) return;
        if (trigger) trigger.setAttribute('aria-expanded', 'false');

        if (trigger) {
            trigger.addEventListener('click', function (event) {
                if (!window.matchMedia('(max-width: 900px)').matches) return;
                event.preventDefault();
                event.stopPropagation();
                const isOpen = item.classList.contains('mega-menu-open');
                if (isOpen) closeMenu(megaMenu);
                else openMenu(item, megaMenu);
            });
        }
        
        // Mouse enter on nav item
        item.addEventListener('mouseenter', function() {
            if (window.matchMedia('(max-width: 900px)').matches) return;
            openMenu(item, megaMenu);
        });
        
        // Mouse leave from nav item
        item.addEventListener('mouseleave', function() {
            if (window.matchMedia('(max-width: 900px)').matches) return;
            scheduleClose(megaMenu);
        });
        
        // Keep menu open when hovering over it
        megaMenu.addEventListener('mouseenter', function() {
            if (window.matchMedia('(max-width: 900px)').matches) return;
            clearTimeout(menuTimeout);
        });
        
        megaMenu.addEventListener('mouseleave', function() {
            if (window.matchMedia('(max-width: 900px)').matches) return;
            scheduleClose(megaMenu);
        });
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 900) {
            megaMenuItems.forEach(function (item) {
                const menu = item.querySelector('.mega-menu');
                if (menu) closeMenu(menu);
            });
        }
    }, { passive: true });
    
    // Close mega menus on clicking outside
    document.addEventListener('click', (e) => {
        const isClickInside = Array.from(megaMenuItems).some(item => 
            item.contains(e.target)
        );
        
        if (!isClickInside) {
            megaMenuItems.forEach(item => {
                const megaMenu = item.querySelector('.mega-menu');
                if (megaMenu) closeMenu(megaMenu);
            });
        }
    });
    
    // Keyboard navigation
    megaMenuItems.forEach(item => {
        const trigger = item.querySelector('.nav-link');
        const megaMenu = item.querySelector('.mega-menu');
        
        if (!trigger || !megaMenu) return;
        
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const isOpen = megaMenu.style.visibility === 'visible';
                
                if (isOpen) {
                    closeMenu(megaMenu);
                } else {
                    openMenu(item, megaMenu);
                }
            }
            
            if (e.key === 'Escape') {
                closeMenu(megaMenu);
                trigger.focus();
            }
        });

        megaMenu.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMenu(megaMenu);
                trigger.focus();
            }
        });
    });
}

// ===== SCROLL ANIMATIONS (AOS-like) =====
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.count, .count-milestone');
    
    if (!counters.length) return;
    
    const observerOptions = {
        root: null,
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const easeOutQuad = (t) => t * (2 - t);
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds animation
        const startTime = performance.now();
        const startValue = 0;
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuad(progress);
            const current = Math.floor(easedProgress * (target - startValue) + startValue);
            
            // Format number with commas for thousands
            if (target >= 1000) {
                counter.textContent = current.toLocaleString('en-US');
            } else {
                counter.textContent = current;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                // Final value
                if (target >= 1000) {
                    counter.textContent = target.toLocaleString('en-US');
                } else {
                    counter.textContent = target;
                }
                counter.classList.add('counted');
            }
        };
        
        requestAnimationFrame(updateCounter);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                // Small delay for better UX
                setTimeout(() => {
                    animateCounter(entry.target);
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counter.textContent = '0';
        observer.observe(counter);
    });
}

// ===== ANIMATED WORDS ROTATION =====
function initAnimatedWords() {
    // Support both old and new class names
    const wordsContainers = document.querySelectorAll('.animated-words, .showcase-words');
    
    wordsContainers.forEach(container => {
        const words = container.querySelectorAll('.word, .showcase-word');
        
        if (words.length === 0) return;
        
        let currentIndex = 0;
        
        const showNextWord = () => {
            words.forEach(word => word.classList.remove('active'));
            currentIndex = (currentIndex + 1) % words.length;
            words[currentIndex].classList.add('active');
        };
        
        // Initialize first word
        words[0].classList.add('active');
        
        // Rotate words every 2.5 seconds
        setInterval(showNextWord, 2500);
    });
}

// ===== ABOUT SECTION INTERACTIVE EFFECTS =====
// ===== ABOUT SECTION - ULTRA CREATIVE INTERACTIONS =====
function initAboutSection() {
    const aboutSection = document.querySelector('.about-section');
    if (!aboutSection) return;
    
    // MEGA CARD INTERACTIONS
    const megaShowcase = aboutSection.querySelector('.mega-showcase');
    const megaFeatures = aboutSection.querySelectorAll('.mega-feature');
    const megaStatsBar = aboutSection.querySelector('.mega-stats-bar');
    const statCells = aboutSection.querySelectorAll('.stat-cell');
    
    // Showcase Card - Parallax Image & Shine Effect
    if (megaShowcase) {
        const showcaseImg = megaShowcase.querySelector('.showcase-img-wrap img');
        const imgShine = megaShowcase.querySelector('.img-shine');
        
        megaShowcase.addEventListener('mousemove', function(e) {
            const rect = megaShowcase.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            // Subtle image parallax
            if (showcaseImg) {
                const moveX = (x - 0.5) * 10;
                const moveY = (y - 0.5) * 10;
                showcaseImg.style.transform = `scale(1.08) translate(${moveX}px, ${moveY}px)`;
            }
        });
        
        megaShowcase.addEventListener('mouseleave', function() {
            if (showcaseImg) {
                showcaseImg.style.transform = 'scale(1)';
            }
        });
    }
    
    // Feature Cards - Stagger Hover Effect
    megaFeatures.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            megaFeatures.forEach((other, i) => {
                if (i !== index) {
                    other.style.opacity = '0.6';
                    other.style.transform = 'scale(0.98)';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            megaFeatures.forEach(other => {
                other.style.opacity = '1';
                other.style.transform = '';
            });
        });
    });
    
    // Stats Bar - Sequential Pulse on Hover
    if (megaStatsBar) {
        megaStatsBar.addEventListener('mouseenter', function() {
            statCells.forEach((cell, i) => {
                setTimeout(() => {
                    cell.style.transform = 'scale(1.02)';
                    setTimeout(() => {
                        cell.style.transform = '';
                    }, 200);
                }, i * 100);
            });
        });
    }
    
    // Scroll-triggered animations
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateAboutParallax();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    
    function updateAboutParallax() {
        const scrolled = window.pageYOffset;
        const sectionTop = aboutSection.offsetTop;
        const sectionHeight = aboutSection.offsetHeight;
        const viewportHeight = window.innerHeight;
        
        // Only animate when section is visible
        if (scrolled + viewportHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
            const progress = (scrolled + viewportHeight - sectionTop) / (sectionHeight + viewportHeight);
            
            // Parallax blobs
            const blobs = aboutSection.querySelectorAll('.morph-blob');
            blobs.forEach((blob, i) => {
                const speed = (i + 1) * 0.03;
                blob.style.transform = `translateY(${progress * speed * 100}px)`;
            });
            
            // Crystal rotation based on scroll
            const crystals = aboutSection.querySelectorAll('.crystal');
            crystals.forEach((crystal, i) => {
                const rotation = progress * 180 * (i % 2 === 0 ? 1 : -1);
                crystal.style.transform = `rotate(${rotation}deg)`;
            });
        }
    }
    
    // Initialize
    updateAboutParallax();
    
    // Split Title Word Hover Effect
    const splitWords = aboutSection.querySelectorAll('.split-word');
    splitWords.forEach(word => {
        word.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        word.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// ===== FORM VALIDATION & ANIMATION =====
function initFormValidation() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, textarea, select');
    
    // Add placeholder attribute for proper label animation
    inputs.forEach(input => {
        input.setAttribute('placeholder', ' ');
        
        // Input focus animation
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const formData = new FormData(form);
        
        // Basic validation
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderBottomColor = '#ef4444';
                setTimeout(() => {
                    input.style.borderBottomColor = '';
                }, 2000);
            }
        });
        
        if (isValid) {
            // Show success message
            showNotification('Thank you! Your message has been sent successfully.', 'success');
            form.reset();
            
            // Reset form group states
            inputs.forEach(input => {
                input.parentElement.classList.remove('focused');
            });
        } else {
            showNotification('Please fill in all required fields.', 'error');
        }
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '2rem',
        right: '2rem',
        padding: '1rem 2rem',
        background: type === 'success' ? '#7FA69B' : '#ef4444',
        color: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        zIndex: '10000',
        animation: 'slideInRight 0.5s ease-out',
        fontWeight: '600',
        maxWidth: '400px'
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Add notification animations to CSS dynamically
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== SCROLL TO TOP BUTTON =====
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#home') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for navbar height
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== PARALLAX SCROLL EFFECT =====
function initParallaxEffect() {
    const parallaxBg = document.querySelector('.hero-background-image[data-parallax]');
    const parallaxElements = document.querySelectorAll('.gradient-blob');
    const visualBgImage = document.querySelector('.visual-bg-image[data-parallax-bg]');
    const floatingShapes = document.querySelectorAll('.floating-shape');
    const animatedLines = document.querySelectorAll('.animated-line');
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                // Hero parallax background image with smooth scale
                if (parallaxBg && scrolled < window.innerHeight) {
                    const speed = 0.4;
                    const scale = 1.1 - (scrolled * 0.0001);
                    parallaxBg.style.transform = `scale(${Math.max(1, scale)}) translateY(${scrolled * speed}px)`;
                }
                
                // Parallax blobs with different speeds
                parallaxElements.forEach((element, index) => {
                    const speed = 0.2 + (index * 0.15);
                    const yPos = -(scrolled * speed);
                    const rotation = scrolled * 0.02 * (index + 1);
                    element.style.transform = `translate3d(0, ${yPos}px, 0) rotate(${rotation}deg)`;
                });
                
                // Floating shapes parallax
                floatingShapes.forEach((shape, index) => {
                    const speed = 0.1 + (index * 0.05);
                    const yPos = -(scrolled * speed);
                    shape.style.marginTop = `${yPos}px`;
                });
                
                // About visual section parallax
                if (visualBgImage) {
                    const visualSection = visualBgImage.closest('.about-visual');
                    if (visualSection) {
                        const rect = visualSection.getBoundingClientRect();
                        const windowHeight = window.innerHeight;
                        
                        if (rect.top < windowHeight && rect.bottom > 0) {
                            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
                            const parallaxOffset = (progress - 0.5) * 60;
                            const img = visualBgImage.querySelector('img');
                            if (img) {
                                img.style.transform = `scale(1.15) translateY(${parallaxOffset}px)`;
                            }
                        }
                    }
                }
                
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Smooth scroll reveal for hero background
    window.addEventListener('scroll', () => {
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const rect = heroSection.getBoundingClientRect();
            const opacity = Math.max(0, Math.min(1, (rect.bottom / window.innerHeight)));
            if (parallaxBg) {
                parallaxBg.style.opacity = opacity;
            }
        }
    });
}

// ===== IMAGE LAZY LOADING =====
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== CURSOR EFFECT (Optional Premium Feature) =====
function initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    
    Object.assign(cursor.style, {
        width: '20px',
        height: '20px',
        border: '2px solid #7FA69B',
        borderRadius: '50%',
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: '9999',
        transition: 'transform 0.2s ease',
        display: 'none'
    });
    
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Scale cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.background = 'rgba(127, 166, 155, 0.2)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'transparent';
        });
    });
}

// ===== PRODUCT CARDS TILT EFFECT =====
function initTiltEffect() {
    const cards = document.querySelectorAll('.product-card, .about-card, .value-card, .event-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Initialize tilt effect after DOM load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initTiltEffect, 1000);
});

// ===== NETWORK MAP PULSE MARKERS ANIMATION =====
function initNetworkPulse() {
    const markers = document.querySelectorAll('.pulse-marker');
    
    markers.forEach((marker, index) => {
        marker.style.animationDelay = `${index * 0.5}s`;
    });
}

// Initialize network pulse
document.addEventListener('DOMContentLoaded', initNetworkPulse);

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
class AnimationObserver {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                root: null,
                threshold: 0.1,
                rootMargin: '0px'
            }
        );
    }
    
    observe(elements) {
        elements.forEach(element => this.observer.observe(element));
    }
    
    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Initialize animation observer
const animationObserver = new AnimationObserver();
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.about-card, .product-card, .value-card, .event-card, .stat-card'
    );
    animationObserver.observe(animatedElements);
});

// ===== MOBILE TOUCH INTERACTIONS =====
function initTouchInteractions() {
    if ('ontouchstart' in window) {
        const cards = document.querySelectorAll('.product-card, .about-card, .value-card');
        
        cards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', initTouchInteractions);

// ===== PRELOAD CRITICAL IMAGES =====
function preloadImages() {
    const images = [
        'https://www.20microns.com/assets/images/everyday_life.jpg',
        'https://www.20microns.com/assets/images/our_values.jpg',
        'https://www.20microns.com/assets/images/our_commitment.jpg',
        'https://www.20microns.com/assets/images/our_credibility.jpg',
        'https://www.20microns.com/assets/images/innovative_img.jpg',
        'https://www.20microns.com/assets/images/network_map.png'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Preload images on page load
window.addEventListener('load', preloadImages);

// ===== ACCESSIBILITY ENHANCEMENTS =====
function initAccessibility() {
    // Keyboard navigation for cards
    const cards = document.querySelectorAll('.product-card, .about-card, .event-card');
    
    cards.forEach(card => {
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const link = this.querySelector('a');
                if (link) link.click();
            }
        });
    });
    
    // Focus visible styles
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });
}

document.addEventListener('DOMContentLoaded', initAccessibility);

// ===== ENHANCED SCROLL ANIMATIONS WITH BLUR =====
function initBlurScrollAnimations() {
    // Word-by-word reveal animation
    const revealTexts = document.querySelectorAll('.reveal-text');
    
    revealTexts.forEach(text => {
        const words = text.textContent.trim().split(' ');
        text.innerHTML = words.map((word, i) => 
            `<span class="word" style="transition-delay: ${i * 0.08}s">${word}</span>`
        ).join(' ');
    });
    
    // Character reveal animation
    const revealChars = document.querySelectorAll('.reveal-chars');
    
    revealChars.forEach(text => {
        const chars = text.textContent.trim().split('');
        text.innerHTML = chars.map((char, i) => 
            `<span class="char" style="transition-delay: ${i * 0.03}s">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('');
    });
    
    // Section titles word animation
    const sectionTitles = document.querySelectorAll('.section-title');
    
    sectionTitles.forEach(title => {
        const lines = title.querySelectorAll('.title-line');
        if (lines.length === 0) {
            // Handle titles without title-line spans
            const highlight = title.querySelector('.highlight');
            if (highlight) {
                const highlightText = highlight.textContent;
                const beforeText = title.textContent.replace(highlightText, '').trim();
                // Keep structure but add animation classes
            }
        }
    });
    
    // Intersection Observer for reveal animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all reveal elements
    document.querySelectorAll('.reveal-text, .reveal-chars, .image-reveal, .line-reveal, .gradient-reveal, .section-reveal').forEach(el => {
        revealObserver.observe(el);
    });
    
    // Staggered items animation
    const staggerContainers = document.querySelectorAll('.stagger-container');
    
    staggerContainers.forEach(container => {
        const items = container.querySelectorAll('.stagger-item');
        items.forEach((item, i) => {
            item.style.transitionDelay = `${i * 0.1}s`;
        });
    });
    
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.stagger-item');
                items.forEach(item => item.classList.add('revealed'));
                staggerObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    staggerContainers.forEach(container => {
        staggerObserver.observe(container);
    });
}

// ===== SMOOTH SCROLL BLUR EFFECT =====
function initScrollBlurEffect() {
    const blurElements = document.querySelectorAll('.scroll-blur');
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.pageYOffset;
                const windowHeight = window.innerHeight;
                
                blurElements.forEach(element => {
                    const rect = element.getBoundingClientRect();
                    const elementCenter = rect.top + rect.height / 2;
                    const distanceFromCenter = Math.abs(elementCenter - windowHeight / 2);
                    const maxDistance = windowHeight / 2;
                    const blurAmount = Math.max(0, (distanceFromCenter / maxDistance - 0.5) * 10);
                    
                    element.style.filter = `blur(${blurAmount}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ===== PARALLAX TEXT ON SCROLL =====
function initParallaxText() {
    const parallaxTexts = document.querySelectorAll('.parallax-text');
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.pageYOffset;
                
                parallaxTexts.forEach(text => {
                    const speed = parseFloat(text.dataset.speed) || 0.1;
                    const yPos = scrollY * speed;
                    text.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ===== SMOOTH SECTION REVEAL =====
function initSectionReveal() {
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
                
                // Animate children with stagger
                const animChildren = entry.target.querySelectorAll('[data-aos]');
                animChildren.forEach((child, i) => {
                    const delay = child.getAttribute('data-aos-delay') || (i * 100);
                    setTimeout(() => {
                        child.classList.add('aos-animate');
                    }, delay);
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '-10% 0px -10% 0px'
    });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// ===== SMOOTH COUNTER WITH EASING =====
function initSmoothCounters() {
    const counters = document.querySelectorAll('.count');
    
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
    
    const animateValue = (element, start, end, duration) => {
        const startTime = performance.now();
        
        const updateValue = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuart(progress);
            const currentValue = Math.round(start + (end - start) * easedProgress);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            }
        };
        
        requestAnimationFrame(updateValue);
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateValue(entry.target, 0, target, 2000);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ===== MOUSE MOVE PARALLAX =====
function initMouseParallax() {
    const parallaxContainers = document.querySelectorAll('.mouse-parallax');
    
    parallaxContainers.forEach(container => {
        const layers = container.querySelectorAll('.parallax-layer');
        
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const mouseX = e.clientX - rect.left - centerX;
            const mouseY = e.clientY - rect.top - centerY;
            
            layers.forEach(layer => {
                const depth = parseFloat(layer.dataset.depth) || 0.1;
                const moveX = mouseX * depth;
                const moveY = mouseY * depth;
                
                layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
        
        container.addEventListener('mouseleave', () => {
            layers.forEach(layer => {
                layer.style.transform = 'translate(0, 0)';
                layer.style.transition = 'transform 0.5s ease';
            });
        });
        
        container.addEventListener('mouseenter', () => {
            layers.forEach(layer => {
                layer.style.transition = 'none';
            });
        });
    });
}

// ===== SMOOTH SCROLL PROGRESS =====
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--primary-light));
        width: 0%;
        z-index: 10001;
        transition: width 0.1s linear;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
    });
}

// Initialize all new animations
document.addEventListener('DOMContentLoaded', function() {
    initBlurScrollAnimations();
    initSectionReveal();
    initScrollProgress();
    initMouseParallax();
});

// ===== DYNAMIC YEAR UPDATE =====
function updateYear() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

document.addEventListener('DOMContentLoaded', updateYear);

// ===== CONSOLE MESSAGE =====
console.log('%c20 MICRONS', 'font-size: 40px; font-weight: bold; color: #7FA69B;');
console.log('%cWebsite designed with modern technologies', 'font-size: 14px; color: #5C6E6A;');
console.log('%c© 2025 20 Microns. All rights reserved.', 'font-size: 12px; color: #8A9C98;');

// ===== PREMIUM CARD ANIMATIONS =====
function initCardAnimations() {
    const cards = document.querySelectorAll('.about-card');
    const sectionHeader = document.querySelector('.about-section .section-header');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Animate section header
    if (sectionHeader) {
        const headerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    headerObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        headerObserver.observe(sectionHeader);
    }
    
    // Animate cards with stagger effect
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const cards = document.querySelectorAll('.about-card');
                const cardIndex = Array.from(cards).indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, cardIndex * 150);
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px) scale(0.95)';
        card.style.transition = 'opacity 0.8s cubic-bezier(0.23, 1, 0.32, 1), transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        cardObserver.observe(card);
    });
}

// ===== CARD HOVER PARALLAX EFFECT =====
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.about-card');
    
    cards.forEach(card => {
        const cardNumber = card.querySelector('.card-number');
        const cardGlow = card.querySelector('.card-glow');
        const cardLink = card.querySelector('.card-link');
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            const rotateX = deltaY * -8;
            const rotateY = deltaX * 8;
            
            card.style.transform = `translateY(-16px) scale(1.02) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            if (cardNumber) {
                cardNumber.style.transform = `translateX(${deltaX * 20}px) translateY(${deltaY * -10 - 5}px)`;
            }
            
            if (cardGlow) {
                cardGlow.style.transform = `translate(${deltaX * 30}px, ${deltaY * 30}px) scale(1.2)`;
            }
            
            // Magnetic effect for Learn More button
            if (cardLink) {
                const linkRect = cardLink.getBoundingClientRect();
                const linkX = e.clientX - linkRect.left - linkRect.width / 2;
                const linkY = e.clientY - linkRect.top - linkRect.height / 2;
                const distance = Math.sqrt(linkX * linkX + linkY * linkY);
                
                if (distance < 150) {
                    const strength = (150 - distance) / 150;
                    const moveX = (linkX / distance) * strength * 15;
                    const moveY = (linkY / distance) * strength * 15;
                    cardLink.style.transform = `translate(${moveX}px, ${moveY}px)`;
                } else {
                    cardLink.style.transform = 'translate(0, 0)';
                }
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1) perspective(1000px) rotateX(0deg) rotateY(0deg)';
            
            if (cardNumber) {
                cardNumber.style.transform = 'translateX(0) translateY(0)';
            }
            
            if (cardGlow) {
                cardGlow.style.transform = 'translate(0, 0) scale(1)';
            }
            
            if (cardLink) {
                cardLink.style.transform = 'translate(0, 0)';
            }
        });
        
        // Add click ripple effect
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: rgba(127, 166, 155, 0.4);
                border-radius: 50%;
                pointer-events: none;
                animation: rippleEffect 0.6s ease-out;
            `;
            
            const rect = this.getBoundingClientRect();
            ripple.style.left = (e.clientX - rect.left - 10) + 'px';
            ripple.style.top = (e.clientY - rect.top - 10) + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation to stylesheet
    if (!document.getElementById('ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes rippleEffect {
                to {
                    transform: scale(20);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== PRODUCT CARDS 3D TILT EFFECT =====
function initProductCards3D() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const iconWrapper = card.querySelector('.product-icon-wrapper');
        const gradientBg = card.querySelector('.product-gradient-bg');
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            const rotateX = deltaY * -5;
            const rotateY = deltaX * 5;
            
            card.style.transform = `translateY(-16px) scale(1.02) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            if (iconWrapper) {
                iconWrapper.style.transform = `rotate(${10 + deltaX * 10}deg) scale(${1.1 + Math.abs(deltaX) * 0.1})`;
            }
            
            if (gradientBg) {
                gradientBg.style.transform = `translate(${deltaX * 30}px, ${deltaY * 30}px) scale(1.1)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1) perspective(1000px) rotateX(0deg) rotateY(0deg)';
            
            if (iconWrapper) {
                iconWrapper.style.transform = 'rotate(0deg) scale(1)';
            }
            
            if (gradientBg) {
                gradientBg.style.transform = 'translate(0, 0) scale(1)';
            }
        });
        
        // Magnetic button effect
        const button = card.querySelector('.product-link');
        if (button) {
            card.addEventListener('mousemove', (e) => {
                const buttonRect = button.getBoundingClientRect();
                const buttonX = e.clientX - buttonRect.left - buttonRect.width / 2;
                const buttonY = e.clientY - buttonRect.top - buttonRect.height / 2;
                const distance = Math.sqrt(buttonX * buttonX + buttonY * buttonY);
                
                if (distance < 120) {
                    const strength = (120 - distance) / 120;
                    const moveX = (buttonX / distance) * strength * 12;
                    const moveY = (buttonY / distance) * strength * 12;
                    button.style.transform = `translate(${moveX}px, ${moveY}px)`;
                } else {
                    button.style.transform = 'translate(0, 0)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        }
        
        // Entrance animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.95)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(card);
    });
}

// ===== INDUSTRIES HORIZONTAL SLIDER WITH PARALLAX =====
function initIndustriesSlider() {
    // New Creative Industries Parallax Slider
    const parallaxTrack = document.querySelector('.ind-parallax-track');
    const cardWrappers = document.querySelectorAll('.ind-card-wrapper');
    const progressFill = document.querySelector('.ind-progress-fill');
    const progressDots = document.querySelectorAll('.ind-dot');
    
    if (parallaxTrack && cardWrappers.length > 0) {
        initCreativeIndustriesSlider(parallaxTrack, cardWrappers, progressFill, progressDots);
    }
    
    // Legacy slider support
    const sliderWrapper = document.querySelector('.industries-slider-wrapper');
    const slider = document.querySelector('.industries-slider');
    const items = document.querySelectorAll('.industry-item');
    
    if (!sliderWrapper || !slider || items.length === 0) return;
    
    let isDown = false;
    let startX;
    let scrollLeft;
    
    // Smooth drag to scroll with reduced sensitivity
    sliderWrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        sliderWrapper.style.cursor = 'grabbing';
        sliderWrapper.style.scrollBehavior = 'auto';
        startX = e.pageX - sliderWrapper.offsetLeft;
        scrollLeft = sliderWrapper.scrollLeft;
    });
    
    sliderWrapper.addEventListener('mouseleave', () => {
        isDown = false;
        sliderWrapper.style.cursor = 'grab';
        sliderWrapper.style.scrollBehavior = 'smooth';
    });
    
    sliderWrapper.addEventListener('mouseup', () => {
        isDown = false;
        sliderWrapper.style.cursor = 'grab';
        sliderWrapper.style.scrollBehavior = 'smooth';
    });
    
    sliderWrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - sliderWrapper.offsetLeft;
        const walk = (x - startX) * 1.5; // Reduced from 2 to 1.5 for smoother control
        sliderWrapper.scrollLeft = scrollLeft - walk;
    });
    
    // Smoother parallax effect on scroll
    let ticking = false;
    sliderWrapper.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollPosition = sliderWrapper.scrollLeft;
                const maxScroll = sliderWrapper.scrollWidth - sliderWrapper.clientWidth;
                
                items.forEach((item, index) => {
                    const itemLeft = item.offsetLeft;
                    const itemCenter = itemLeft + (item.offsetWidth / 2);
                    const viewportCenter = scrollPosition + (sliderWrapper.clientWidth / 2);
                    const distance = itemCenter - viewportCenter;
                    
                    // Smoother scale transition with less aggressive range
                    const scale = Math.max(0.92, 1 - Math.abs(distance) / 1500);
                    const opacity = Math.max(0.6, 1 - Math.abs(distance) / 1200);
                    
                    item.style.transform = `scale(${scale})`;
                    item.style.opacity = opacity;
                });
                
                // Update scroll progress indicator
                updateScrollProgress(scrollPosition, maxScroll);
                
                // Check if fully scrolled and trigger next section scroll
                checkFullyScrolled(scrollPosition, maxScroll);
                
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Update custom scrollbar
    function updateScrollProgress(current, max) {
        if (!document.querySelector('.industries-scroll-progress')) {
            const progressBar = document.createElement('div');
            progressBar.className = 'industries-scroll-progress';
            progressBar.style.cssText = `
                position: absolute;
                bottom: 0;
                left: 3rem;
                height: 3px;
                background: var(--primary-color);
                border-radius: 2px;
                transition: width 0.15s ease-out;
                pointer-events: none;
                z-index: 10;
            `;
            sliderWrapper.parentElement.appendChild(progressBar);
        }
        
        const bar = document.querySelector('.industries-scroll-progress');
        if (bar) {
            const progress = max > 0 ? (current / max) * 100 : 0;
            bar.style.width = `calc(${Math.min(progress, 100)}% * 0.85)`;
        }
    }
    
    // Check if slider is fully scrolled
    let hasScrolledToNext = false;
    function checkFullyScrolled(current, max) {
        if (current >= max - 20 && !hasScrolledToNext && max > 0) {
            hasScrolledToNext = true;
            // Smooth transition to next section after a brief delay
            setTimeout(() => {
                const nextSection = document.querySelector('.values-section');
                if (nextSection) {
                    nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 800);
        }
        
        if (current < max - 150) {
            hasScrolledToNext = false;
        }
    }
    
    // Enhanced wheel scroll for horizontal slider with better sensitivity
    sliderWrapper.addEventListener('wheel', (e) => {
        // Allow vertical scroll if scrolling vertically
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        // Smooth scroll with optimized delta
        const scrollAmount = e.deltaY * 0.8; // Reduced from 1 to 0.8 for finer control
        sliderWrapper.scrollBy({
            left: scrollAmount,
            behavior: 'auto'
        });
    }, { passive: false });
    
    // Enhanced touch support for mobile
    let touchStartX = 0;
    let touchScrollLeft = 0;
    let isTouching = false;
    
    sliderWrapper.addEventListener('touchstart', (e) => {
        isTouching = true;
        touchStartX = e.touches[0].pageX;
        touchScrollLeft = sliderWrapper.scrollLeft;
        sliderWrapper.style.scrollBehavior = 'auto';
    }, { passive: true });
    
    sliderWrapper.addEventListener('touchmove', (e) => {
        if (!isTouching) return;
        const touchX = e.touches[0].pageX;
        const walk = (touchStartX - touchX) * 1.2; // Smooth touch scrolling
        sliderWrapper.scrollLeft = touchScrollLeft + walk;
    }, { passive: true });
    
    sliderWrapper.addEventListener('touchend', () => {
        isTouching = false;
        sliderWrapper.style.scrollBehavior = 'smooth';
    }, { passive: true });
    
    // Initial staggered animation for items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, index * 80); // Reduced delay for faster appearance
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Set initial state for items
    items.forEach(item => {
        item.style.opacity = '0.5';
        item.style.transform = 'scale(0.9)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    });
    
    observer.observe(sliderWrapper);
    
    // Keyboard navigation with smoother scrolling
    sliderWrapper.setAttribute('tabindex', '0');
    sliderWrapper.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            sliderWrapper.scrollBy({
                left: 250,
                behavior: 'smooth'
            });
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            sliderWrapper.scrollBy({
                left: -250,
                behavior: 'smooth'
            });
        }
    });
    
    // Add navigation buttons for better UX
    addNavigationButtons();
    
    function addNavigationButtons() {
        const navLeft = document.createElement('button');
        const navRight = document.createElement('button');
        
        navLeft.className = 'slider-nav slider-nav-left';
        navRight.className = 'slider-nav slider-nav-right';
        
        navLeft.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>';
        navRight.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>';
        
        navLeft.style.cssText = `
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            width: 48px;
            height: 48px;
            background: white;
            border: 2px solid rgba(127, 166, 155, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 10;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        `;
        
        navRight.style.cssText = navLeft.style.cssText.replace('left: 1rem', 'right: 1rem');
        
        navLeft.addEventListener('mouseenter', () => {
            navLeft.style.background = 'var(--primary-color)';
            navLeft.style.borderColor = 'var(--primary-color)';
            navLeft.style.color = 'white';
            navLeft.querySelector('svg').style.stroke = 'white';
        });
        
        navLeft.addEventListener('mouseleave', () => {
            navLeft.style.background = 'white';
            navLeft.style.borderColor = 'rgba(127, 166, 155, 0.2)';
            navLeft.querySelector('svg').style.stroke = 'currentColor';
        });
        
        navRight.addEventListener('mouseenter', () => {
            navRight.style.background = 'var(--primary-color)';
            navRight.style.borderColor = 'var(--primary-color)';
            navRight.style.color = 'white';
            navRight.querySelector('svg').style.stroke = 'white';
        });
        
        navRight.addEventListener('mouseleave', () => {
            navRight.style.background = 'white';
            navRight.style.borderColor = 'rgba(127, 166, 155, 0.2)';
            navRight.querySelector('svg').style.stroke = 'currentColor';
        });
        
        navLeft.querySelector('svg').style.cssText = 'width: 24px; height: 24px; transition: stroke 0.3s ease;';
        navRight.querySelector('svg').style.cssText = 'width: 24px; height: 24px; transition: stroke 0.3s ease;';
        
        navLeft.addEventListener('click', () => {
            sliderWrapper.scrollBy({
                left: -300,
                behavior: 'smooth'
            });
        });
        
        navRight.addEventListener('click', () => {
            sliderWrapper.scrollBy({
                left: 300,
                behavior: 'smooth'
            });
        });
        
        sliderWrapper.parentElement.style.position = 'relative';
        sliderWrapper.parentElement.appendChild(navLeft);
        sliderWrapper.parentElement.appendChild(navRight);
        
        // Show/hide buttons based on scroll position
        sliderWrapper.addEventListener('scroll', () => {
            const scrollLeft = sliderWrapper.scrollLeft;
            const maxScroll = sliderWrapper.scrollWidth - sliderWrapper.clientWidth;
            
            navLeft.style.opacity = scrollLeft > 10 ? '1' : '0';
            navLeft.style.pointerEvents = scrollLeft > 10 ? 'auto' : 'none';
            
            navRight.style.opacity = scrollLeft < maxScroll - 10 ? '1' : '0';
            navRight.style.pointerEvents = scrollLeft < maxScroll - 10 ? 'auto' : 'none';
        });
        
        // Initial state
        navLeft.style.opacity = '0';
        navLeft.style.pointerEvents = 'none';
    }
}

// ===== VALUES SECTION PARALLAX =====
function initValuesParallax() {
    const valuesCards = document.querySelectorAll('.value-card.horizontal');
    
    if (!valuesCards.length) return;
    
    // Parallax on scroll
    function updateValuesParallax() {
        valuesCards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const cardCenter = rect.top + rect.height / 2;
            const scrollProgress = (windowHeight / 2 - cardCenter) / windowHeight;
            
            // Parallax effect on image
            const image = card.querySelector('.value-image');
            const gradientBg = card.querySelector('.value-gradient-bg');
            const icon = card.querySelector('.value-icon-wrapper');
            const accents = card.querySelectorAll('.value-corner-accent');
            
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Image parallax
                if (image) {
                    const imageMove = scrollProgress * 30;
                    image.style.transform = `translateY(${imageMove}px) scale(1.05)`;
                }
                
                // Gradient parallax
                if (gradientBg) {
                    const gradientMove = scrollProgress * -20;
                    gradientBg.style.transform = `translate(${gradientMove}px, ${gradientMove * 0.5}px) scale(1.1)`;
                }
                
                // Icon rotation based on scroll
                if (icon) {
                    const rotation = scrollProgress * 15;
                    icon.style.transform = `rotate(${rotation}deg)`;
                }
                
                // Accent elements scale
                accents.forEach((accent, i) => {
                    const delay = i * 0.1;
                    const scale = 1 + Math.abs(scrollProgress) * 0.3;
                    accent.style.transform = `scale(${scale})`;
                    accent.style.transitionDelay = `${delay}s`;
                });
            }
        });
    }
    
    // Enhanced hover effects with 3D transforms
    valuesCards.forEach((card, index) => {
        const content = card.querySelector('.value-content');
        const image = card.querySelector('.value-image');
        const icon = card.querySelector('.value-icon-wrapper');
        
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            if (icon) {
                icon.style.transform = 'rotate(0deg) scale(1)';
            }
        });
        
        // 3D tilt effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            const tiltX = deltaY * 3;
            const tiltY = deltaX * -3;
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
            
            if (image) {
                image.style.transform = `translateY(${deltaY * 10}px) scale(1.1)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            if (image) {
                image.style.transform = 'translateY(0) scale(1.05)';
            }
        });
    });
    
    // Smooth scroll listener
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateValuesParallax();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    
    // Initial update
    updateValuesParallax();
    
    // Intersection Observer for initial animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    });
    
    valuesCards.forEach((card) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(card);
    });
}

// ===== INNOVATION SECTION PARALLAX =====
function initInnovationParallax() {
    const innovationSection = document.querySelector('.innovation-section');
    const pointItems = document.querySelectorAll('.point-item');
    const visualGrid = document.querySelector('.visual-grid');
    const largeVisual = document.querySelector('.visual-item.large');
    const metricCards = document.querySelectorAll('.metric-card');
    
    if (!innovationSection) return;
    
    // Track hover states to prevent conflicts
    const hoverStates = new Map();
    
    // Optimized parallax with separate layers
    function updateInnovationParallax() {
        const rect = innovationSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Only update if section is in viewport
        if (rect.top > windowHeight || rect.bottom < 0) return;
        
        const sectionCenter = rect.top + rect.height / 2;
        const scrollProgress = Math.max(-1, Math.min(1, (windowHeight / 2 - sectionCenter) / windowHeight));
        
        // Large image parallax only - separate layer
        if (largeVisual) {
            const img = largeVisual.querySelector('img');
            if (img) {
                const imageMove = scrollProgress * -20; // Reduced movement for smoothness
                const imageScale = 1.05 + Math.abs(scrollProgress) * 0.03;
                img.style.transform = `translateY(${imageMove}px) scale(${imageScale})`;
            }
        }
    }
    
    // Enhanced 3D tilt effect for point items
    pointItems.forEach((item, index) => {
        const icon = item.querySelector('.point-icon');
        let isHovering = false;
        
        item.addEventListener('mouseenter', () => {
            isHovering = true;
            hoverStates.set(item, true);
        });
        
        item.addEventListener('mousemove', (e) => {
            if (!isHovering) return;
            
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            const tiltX = deltaY * 4; // Reduced for smoother effect
            const tiltY = deltaX * -4;
            
            item.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateX(8px)`;
            
            if (icon) {
                icon.style.transform = `scale(1.08) rotate(${deltaX * 8}deg)`;
            }
        });
        
        item.addEventListener('mouseleave', () => {
            isHovering = false;
            hoverStates.set(item, false);
            item.style.transform = '';
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
    
    // Simplified visual grid tilt
    if (visualGrid) {
        let isGridHovering = false;
        
        visualGrid.addEventListener('mouseenter', () => {
            isGridHovering = true;
        });
        
        visualGrid.addEventListener('mousemove', (e) => {
            if (!isGridHovering) return;
            
            const rect = visualGrid.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            const tiltX = deltaY * 2; // Reduced for smoothness
            const tiltY = deltaX * -2;
            
            visualGrid.style.transform = `perspective(1500px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });
        
        visualGrid.addEventListener('mouseleave', () => {
            isGridHovering = false;
            visualGrid.style.transform = '';
        });
    }
    
    // Simplified magnetic effect for metric cards
    metricCards.forEach((card) => {
        const icon = card.querySelector('.metric-icon svg');
        const value = card.querySelector('.metric-value');
        let isCardHovering = false;
        
        card.addEventListener('mouseenter', () => {
            isCardHovering = true;
        });
        
        card.addEventListener('mousemove', (e) => {
            if (!isCardHovering) return;
            
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            if (icon) {
                icon.style.transform = `translate(${deltaX * 8}px, ${deltaY * 8}px) scale(1.15) rotate(${deltaX * 12}deg)`;
            }
            
            if (value) {
                value.style.transform = `translate(${deltaX * 4}px, ${deltaY * 4}px) scale(1.08)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            isCardHovering = false;
            if (icon) {
                icon.style.transform = '';
            }
            if (value) {
                value.style.transform = '';
            }
        });
    });
    
    // Throttled scroll listener for smooth performance
    let scrollTicking = false;
    let lastScrollTime = Date.now();
    
    window.addEventListener('scroll', () => {
        const now = Date.now();
        if (!scrollTicking && now - lastScrollTime > 16) { // Limit to ~60fps
            window.requestAnimationFrame(() => {
                updateInnovationParallax();
                scrollTicking = false;
                lastScrollTime = now;
            });
            scrollTicking = true;
        }
    }, { passive: true });
    
    // Initial update
    setTimeout(() => updateInnovationParallax(), 100);
    
    // Intersection Observer for initial reveal animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Staggered animation for point items
                pointItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 120);
                });
                
                // Animate metric cards
                metricCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 300 + index * 150);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Set initial state
    pointItems.forEach((item) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-40px)';
        item.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
    });
    
    metricCards.forEach((card) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
    });
    
    observer.observe(innovationSection);
}

// ===== STICKY CONTACT FORM =====
function initStickyContactForm() {
    const formWrapper = document.querySelector('.contact-form-wrapper');
    const contactSection = document.querySelector('.contact-section');
    
    if (!formWrapper || !contactSection || window.innerWidth <= 1024) return;
    
    // Simplified sticky behavior - just handle shadow changes
    function updateStickyForm() {
        const sectionRect = contactSection.getBoundingClientRect();
        const formHeight = formWrapper.offsetHeight;
        const navbarHeight = 100;
        
        // Add enhanced shadow when sticky
        if (sectionRect.top <= navbarHeight && sectionRect.bottom > formHeight + navbarHeight) {
            formWrapper.style.boxShadow = '0 8px 32px rgba(127, 166, 155, 0.16), 0 20px 60px rgba(0, 0, 0, 0.08)';
        } else {
            formWrapper.style.boxShadow = '0 8px 32px rgba(127, 166, 155, 0.16)';
        }
    }
    
    // Throttled scroll listener
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateStickyForm();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    
    // Update on resize
    window.addEventListener('resize', debounce(() => {
        if (window.innerWidth <= 1024) {
            formWrapper.style.position = 'relative';
            formWrapper.style.top = 'auto';
        } else {
            formWrapper.style.position = 'sticky';
            formWrapper.style.top = '100px';
            updateStickyForm();
        }
    }, 200));
    
    // Initial update
    updateStickyForm();
}

// ===== SCROLL REVEAL ANIMATIONS =====
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]');
    
    if (!revealElements.length) return;
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Stop observing once revealed to prevent re-triggering
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

// ===== STAT COUNTERS WITH ANIMATION =====
function initStatCounters() {
    const counters = document.querySelectorAll('.count[data-target]');
    
    if (!counters.length) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    const duration = 2000; // 2 seconds
    const stepTime = duration / 60;
    
    element.classList.add('counting');
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ===== STICKY SCROLL STACKING EFFECT FOR VALUES SECTION =====
function initStickyScrollStack() {
    const valueItems = document.querySelectorAll('.value-item');
    const valuesSection = document.querySelector('.values-section');
    
    if (!valueItems.length || !valuesSection) return;
    
    // Check if mobile view
    function isMobile() {
        return window.innerWidth <= 768;
    }
    
    // Function to update active and passed states based on scroll position
    function updateStackStates() {
        // Skip effect on mobile - show all content
        if (isMobile()) {
            valueItems.forEach(item => {
                item.classList.add('active');
                item.classList.remove('passed');
            });
            return;
        }
        
        const windowHeight = window.innerHeight;
        const stickyTop = 90; // Match the CSS top value
        
        valueItems.forEach((item, index) => {
            const itemRect = item.getBoundingClientRect();
            const h3 = item.querySelector('h3');
            
            if (!h3) return;
            
            const h3Rect = h3.getBoundingClientRect();
            
            // Calculate key thresholds
            const isInView = itemRect.top < windowHeight;
            const isStuck = itemRect.top <= stickyTop;
            const hasPassedSticky = itemRect.bottom < (stickyTop + h3Rect.height + 50);
            
            // Check if next item is pushing this one
            const nextItem = valueItems[index + 1];
            let nextIsPushing = false;
            
            if (nextItem) {
                const nextRect = nextItem.getBoundingClientRect();
                const nextH3 = nextItem.querySelector('h3');
                
                if (nextH3) {
                    const nextH3Rect = nextH3.getBoundingClientRect();
                    // Next is pushing when its heading is close to sticky position
                    nextIsPushing = nextRect.top <= (stickyTop + 150);
                }
            }
            
            // Determine states
            // PASSED: Item has been completely scrolled past
            if (hasPassedSticky) {
                item.classList.add('passed');
                item.classList.remove('active');
            }
            // ACTIVE: Item is stuck and showing content (not being pushed yet)
            else if (isStuck && !nextIsPushing) {
                item.classList.add('active');
                item.classList.remove('passed');
            }
            // TRANSITIONING: Next item is pushing, hide content but keep heading visible
            else if (isStuck && nextIsPushing) {
                item.classList.remove('active');
                item.classList.remove('passed');
            }
            // DEFAULT: Item hasn't reached sticky position yet
            else {
                item.classList.remove('active');
                item.classList.remove('passed');
            }
        });
    }
    
    // Throttled scroll handler for smooth performance
    let ticking = false;
    function requestUpdate() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateStackStates();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Initial update
    updateStackStates();
    
    // Listen to scroll events
    window.addEventListener('scroll', requestUpdate, { passive: true });
    
    // Update on resize
    window.addEventListener('resize', () => {
        requestAnimationFrame(updateStackStates);
    }, { passive: true });
    
    // Intersection Observer for performance optimization
    const observerOptions = {
        root: null,
        rootMargin: '100px 0px',
        threshold: 0.1
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestUpdate();
            }
        });
    }, observerOptions);
    
    sectionObserver.observe(valuesSection);
}

/* =========================================
   PREMIUM MODERN ENHANCEMENTS (2024-2025)
   Cutting-Edge Interactive Features
   ========================================= */

// ===== SCROLL PROGRESS BAR =====
function initScrollProgressBar() {
    let progressBar = document.querySelector('.scroll-progress-bar-top');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress-bar-top';
        document.body.appendChild(progressBar);
    }

    function updateProgress() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
        const scrollHeight = (document.documentElement.scrollHeight || 0) - (document.documentElement.clientHeight || 0);
        const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        progressBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
            updateProgress();
            ticking = false;
        });
    }, { passive: true });

    window.addEventListener('resize', debounce(updateProgress, 100), { passive: true });

    updateProgress();
}

// ===== MAGNETIC ELEMENTS (SUBTLE, NO 3D) =====
function initMagneticElements() {
    const magneticElements = document.querySelectorAll(
        '.btn-magnetic, .cta-btn, .btn-nav, .product-link, .feature-link, .scroll-top, .social-link'
    );

    magneticElements.forEach((element) => {
        let rafId = 0;
        let lastX = 0;
        let lastY = 0;
        let isInside = false;

        function applyTransform() {
            rafId = 0;
            if (!isInside) return;
            element.style.transform = `translate(${lastX}px, ${lastY}px) scale(1.02)`;
        }

        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const distance = Math.sqrt(x * x + y * y);
            const maxDistance = 90;

            isInside = true;

            if (distance > maxDistance) return;

            const strength = (maxDistance - distance) / maxDistance;
            lastX = x * strength * 0.25;
            lastY = y * strength * 0.25;
            element.style.transition = 'transform 0.12s ease-out';

            if (!rafId) rafId = window.requestAnimationFrame(applyTransform);
        });

        element.addEventListener('mouseleave', () => {
            isInside = false;
            lastX = 0;
            lastY = 0;
            if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
            }
            element.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            element.style.transform = '';
        });
    });
}

// ===== PREMIUM CARD EFFECTS (NO 3D TILT) =====
function initPremiumCardEffects() {
    const cards = document.querySelectorAll(
        '.card-premium, .feature-card, .event-card, .product-card, .service-card'
    );

    cards.forEach((card) => {
        card.removeAttribute('data-tilt');
        card.classList.add('card-premium');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// ===== ENHANCED FOCUS STATES (ACCESSIBILITY) =====
function initEnhancedFocusStates() {
    const keyboardModalityKeys = new Set([
        'Tab',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'Home',
        'End',
        'PageUp',
        'PageDown'
    ]);

    function handleKeyDown(e) {
        if (keyboardModalityKeys.has(e.key)) {
            document.body.classList.add('keyboard-nav');
        }
    }

    function handlePointerDown() {
        document.body.classList.remove('keyboard-nav');
    }

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('mousedown', handlePointerDown, true);
    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('touchstart', handlePointerDown, true);

    if (!document.getElementById('focus-styles')) {
        const style = document.createElement('style');
        style.id = 'focus-styles';
        style.textContent = `
            body:not(.keyboard-nav) *:focus { outline: none; }
            body.keyboard-nav *:focus-visible {
                outline: 3px solid var(--color-sage);
                outline-offset: 2px;
                border-radius: 6px;
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== CREATIVE INDUSTRIES PARALLAX SLIDER =====
function initCreativeIndustriesSlider(track, cards, progressFill, dots) {
    let isDown = false;
    let startX;
    let scrollLeft;
    const totalCards = cards.length;
    
    // Mouse drag functionality
    track.addEventListener('mousedown', (e) => {
        isDown = true;
        track.style.cursor = 'grabbing';
        track.style.scrollBehavior = 'auto';
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });
    
    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.cursor = 'grab';
        track.style.scrollBehavior = 'smooth';
    });
    
    track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.cursor = 'grab';
        track.style.scrollBehavior = 'smooth';
    });
    
    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.3;
        track.scrollLeft = scrollLeft - walk;
    });
    
    // Scroll event for parallax effect and progress
    let ticking = false;
    track.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollPos = track.scrollLeft;
                const maxScroll = track.scrollWidth - track.clientWidth;
                const progress = maxScroll > 0 ? (scrollPos / maxScroll) * 100 : 0;
                
                // Update progress bar
                if (progressFill) {
                    progressFill.style.width = `${Math.min(progress, 100)}%`;
                }
                
                // Update active dot
                const activeIndex = Math.round((scrollPos / maxScroll) * (totalCards - 1));
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === activeIndex);
                });
                
                // Parallax effect on cards
                cards.forEach((wrapper, index) => {
                    const card = wrapper.querySelector('.ind-mega-card');
                    if (!card) return;
                    
                    const cardLeft = wrapper.offsetLeft;
                    const cardCenter = cardLeft + (wrapper.offsetWidth / 2);
                    const viewportCenter = scrollPos + (track.clientWidth / 2);
                    const distance = cardCenter - viewportCenter;
                    
                    // Scale and opacity based on distance from center
                    const scale = Math.max(0.88, 1 - Math.abs(distance) / 1200);
                    const opacity = Math.max(0.5, 1 - Math.abs(distance) / 800);
                    const translateY = Math.abs(distance) / 40;
                    
                    card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                    card.style.opacity = opacity;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Wheel scroll for horizontal scrolling
    track.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        track.scrollBy({
            left: e.deltaY * 0.8,
            behavior: 'auto'
        });
    }, { passive: false });
    
    // Touch support
    let touchStartX = 0;
    let touchScrollLeft = 0;
    let isTouching = false;
    
    track.addEventListener('touchstart', (e) => {
        isTouching = true;
        touchStartX = e.touches[0].pageX;
        touchScrollLeft = track.scrollLeft;
        track.style.scrollBehavior = 'auto';
    }, { passive: true });
    
    track.addEventListener('touchmove', (e) => {
        if (!isTouching) return;
        const touchX = e.touches[0].pageX;
        const walk = (touchStartX - touchX) * 1.2;
        track.scrollLeft = touchScrollLeft + walk;
    }, { passive: true });
    
    track.addEventListener('touchend', () => {
        isTouching = false;
        track.style.scrollBehavior = 'smooth';
    }, { passive: true });
    
    // Dot click navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const cardWidth = cards[0].offsetWidth + 18; // card width + gap
            const targetScroll = index * cardWidth;
            track.scrollTo({
                left: targetScroll,
                behavior: 'smooth'
            });
        });
    });
    
    // Keyboard navigation
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            track.scrollBy({ left: 300, behavior: 'smooth' });
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            track.scrollBy({ left: -300, behavior: 'smooth' });
        }
    });
    
    // Initial animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cards.forEach((wrapper, index) => {
                    const card = wrapper.querySelector('.ind-mega-card');
                    if (card) {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, index * 100);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    // Set initial state
    cards.forEach(wrapper => {
        const card = wrapper.querySelector('.ind-mega-card');
        if (card) {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9) translateY(20px)';
            card.style.transition = 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
        }
    });
    
    observer.observe(track);
}

// ===== REMOVE OLD 3D TILT FUNCTIONS =====
// Replace initProductCards3D with premium card effects
function initProductCards3D() {
    // Legacy function - now handled by initPremiumCardEffects
    initPremiumCardEffects();
}

// Replace initTiltEffect with premium card effects
function initTiltEffect() {
    // Legacy function - now handled by initPremiumCardEffects
    initPremiumCardEffects();
}

// ===== INNOVATION SECTION ANIMATIONS =====
function initInnovationSection() {
    const section = document.querySelector('.innovation-section-ultra');
    if (!section) return;
    
    // Animate stat bars on scroll
    const statCards = section.querySelectorAll('.innov-stat-mega');
    const statFills = section.querySelectorAll('.innov-stat-fill');
    
    // Set fill widths
    statFills.forEach((fill, index) => {
        const widths = [85, 75, 95]; // Patents, R&D, Years percentages
        fill.style.setProperty('--fill-width', widths[index] + '%');
    });
    
    // Intersection observer for entrance animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate cards entrance
                const allCards = section.querySelectorAll('.innov-hero-mega, .innov-image-mega, .innov-stat-mega, .innov-feature-mega');
                allCards.forEach((card, index) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    
                    setTimeout(() => {
                        card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 80);
                });
                
                // Counter animation for stats
                const counters = section.querySelectorAll('.innov-stat-num');
                counters.forEach(counter => {
                    const target = parseInt(counter.textContent);
                    if (isNaN(target)) return;
                    
                    let current = 0;
                    const increment = target / 40;
                    const duration = 1500;
                    const stepTime = duration / 40;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            setTimeout(updateCounter, stepTime);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    counter.textContent = '0';
                    setTimeout(updateCounter, 300);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    observer.observe(section);
    
    // Add parallax effect to background spheres
    window.addEventListener('scroll', throttle(() => {
        if (!isElementInViewport(section)) return;
        
        const rect = section.getBoundingClientRect();
        const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        
        const spheres = section.querySelectorAll('.innov-gradient-sphere');
        spheres.forEach((sphere, index) => {
            const speed = (index + 1) * 30;
            const yOffset = (scrollProgress - 0.5) * speed;
            sphere.style.transform = `translateY(${yOffset}px)`;
        });
    }, 16));
    
    // Helper function to check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.bottom > 0 &&
            rect.top < window.innerHeight
        );
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initInnovationSection();
    initProductsSlider();
    initIndustries3DCarousel();
    initAboutOrbitStats();
    initLabMeterAnimations();
});

// ===== COMPLETE PRODUCTS SLIDER =====
function initProductsSlider() {
    const slider = document.querySelector('.products-slider');
    if (!slider || typeof Swiper === 'undefined' || slider.swiper) return;

    // Swiper requires each direct child to be a slide.  Adding the class here
    // keeps the existing product-card markup and hover interaction untouched.
    slider.querySelectorAll(':scope > .swiper-wrapper > .product-mega-card').forEach((card) => {
        card.classList.add('swiper-slide');
    });

    new Swiper(slider, {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 14,
        speed: 650,
        grabCursor: true,
        watchOverflow: true,
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },
        navigation: {
            nextEl: '.products-slider-next',
            prevEl: '.products-slider-prev'
        },
        pagination: {
            el: '.products-slider-pagination',
            clickable: true,
            dynamicBullets: true,
            dynamicMainBullets: 5
        },
        breakpoints: {
            560: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 14 },
            900: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 16 },
            1200: { slidesPerView: 4, slidesPerGroup: 4, spaceBetween: 20 }
        },
        a11y: {
            enabled: true,
            containerMessage: 'Complete 20 Microns product portfolio',
            itemRoleDescriptionMessage: 'Product slide'
        }
    });
}

// ===== INDUSTRIES 3D CAROUSEL =====
function initIndustries3DCarousel() {
    const carousel = document.querySelector('.ind-carousel-3d');
    const track = document.querySelector('.carousel-track-3d');
    const cards = document.querySelectorAll('.carousel-card-wrap');
    const prevBtn = document.querySelector('.nav-btn-3d.nav-prev');
    const nextBtn = document.querySelector('.nav-btn-3d.nav-next');
    const progressFill = document.querySelector('.carousel-progress-3d .progress-fill');
    const progressDots = document.querySelectorAll('.carousel-progress-3d .p-dot');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    const cardWidth = 300; // 280px card + 20px gap
    const totalCards = cards.length;
    
    // Add smooth parallax scrolling effect
    let isScrolling = false;
    let startX, scrollLeft;
    
    // Mouse drag scrolling for desktop
    track.addEventListener('mousedown', (e) => {
        isScrolling = true;
        track.style.cursor = 'grabbing';
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });
    
    track.addEventListener('mouseleave', () => {
        isScrolling = false;
        track.style.cursor = 'grab';
    });
    
    track.addEventListener('mouseup', () => {
        isScrolling = false;
        track.style.cursor = 'grab';
    });
    
    track.addEventListener('mousemove', (e) => {
        if (!isScrolling) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed multiplier
        track.scrollLeft = scrollLeft - walk;
    });
    
    // Set initial cursor
    track.style.cursor = 'grab';
    
    // Update progress indicators
    function updateProgress() {
        const scrollLeft = track.scrollLeft;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
        
        if (progressFill) {
            progressFill.style.width = `${Math.min(progress + 12.5, 100)}%`;
        }
        
        // Calculate current card index
        currentIndex = Math.round(scrollLeft / cardWidth);
        
        // Update dots
        if (progressDots.length > 0) {
            progressDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }
    }
    
    // Scroll to specific card
    function scrollToCard(index) {
        const targetScroll = index * cardWidth;
        track.scrollTo({
            left: targetScroll,
            behavior: 'smooth'
        });
    }
    
    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = Math.max(0, currentIndex - 1);
            scrollToCard(currentIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = Math.min(totalCards - 1, currentIndex + 1);
            scrollToCard(currentIndex);
        });
    }
    
    // Dot navigation
    progressDots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            scrollToCard(i);
        });
    });
    
    // Track scroll updates
    let scrollTicking = false;
    track.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                updateProgress();
                applyParallaxEffect();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });
    
    // Parallax effect for cards based on scroll position
    function applyParallaxEffect() {
        const trackRect = track.getBoundingClientRect();
        const trackCenter = trackRect.left + trackRect.width / 2;
        
        cards.forEach((cardWrap) => {
            const card = cardWrap.querySelector('.ind-card-3d');
            if (!card) return;
            
            const cardRect = cardWrap.getBoundingClientRect();
            const cardCenter = cardRect.left + cardRect.width / 2;
            const distanceFromCenter = cardCenter - trackCenter;
            const maxDistance = trackRect.width / 2;
            
            // Calculate scale and rotation based on distance from center
            const normalizedDistance = Math.min(Math.abs(distanceFromCenter) / maxDistance, 1);
            const scale = 1 - (normalizedDistance * 0.08);
            const rotateY = (distanceFromCenter / maxDistance) * 5;
            const translateZ = -normalizedDistance * 30;
            const opacity = 1 - (normalizedDistance * 0.3);
            
            card.style.transform = `perspective(1000px) scale(${scale}) rotateY(${rotateY}deg) translateZ(${translateZ}px)`;
            card.style.opacity = opacity;
        });
    }
    
    // Initial parallax application
    applyParallaxEffect();
    
    // Initial update
    updateProgress();
    
    // Keyboard navigation
    carousel?.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevBtn?.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn?.click();
        }
    });
    
    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - next card
                currentIndex = Math.min(totalCards - 1, currentIndex + 1);
            } else {
                // Swiped right - previous card
                currentIndex = Math.max(0, currentIndex - 1);
            }
            scrollToCard(currentIndex);
        }
    }
    
    // Auto-resize handling
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            applyParallaxEffect();
            updateProgress();
        }, 100);
    });
}

// ===== ABOUT ORBIT STATS ANIMATIONS =====
function initAboutOrbitStats() {
    const statsBar = document.querySelector('.stats-bar-futuristic');
    
    if (statsBar) {
        // Animate stat module bars on scroll into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const barFills = entry.target.querySelectorAll('.bar-fill');
                    barFills.forEach(fill => {
                        const targetWidth = fill.getAttribute('style')?.match(/--fill:\s*(\d+)%/) || ['', '75'];
                        setTimeout(() => {
                            fill.style.width = fill.style.getPropertyValue('--fill') || '75%';
                        }, 300);
                    });
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsBar);
    }
    
    // Counter animation for orbit cards
    const orbitCards = document.querySelectorAll('.orbit-card');
    orbitCards.forEach(card => {
        const numEl = card.querySelector('.oc-num');
        if (numEl) {
            const targetNum = parseInt(numEl.textContent) || 0;
            numEl.textContent = '0';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateNumber(numEl, targetNum, 2000);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(card);
        }
    });
    
    // Counter for nucleus
    const nucleusNum = document.querySelector('.nucleus-num');
    if (nucleusNum) {
        const targetNum = parseInt(nucleusNum.textContent) || 0;
        nucleusNum.textContent = '0';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumber(nucleusNum, targetNum, 2500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(nucleusNum);
    }
}

// ===== LAB METER ANIMATIONS =====
function initLabMeterAnimations() {
    const meterCards = document.querySelectorAll('.lab-meter-card');
    
    meterCards.forEach(card => {
        const numEl = card.querySelector('.meter-num');
        const gaugeFill = card.querySelector('.gauge-fill');
        
        if (numEl) {
            const targetNum = parseInt(numEl.textContent) || 0;
            numEl.textContent = '0';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateNumber(numEl, targetNum, 2000);
                        
                        // Animate gauge
                        if (gaugeFill) {
                            const gaugeLevel = gaugeFill.style.getPropertyValue('--gauge-level') || '75%';
                            setTimeout(() => {
                                gaugeFill.style.width = gaugeLevel;
                            }, 500);
                        }
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(card);
        }
    });
    
    // Lab module status animations
    const labModules = document.querySelectorAll('.lab-module');
    labModules.forEach((module, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        module.style.opacity = '0';
        module.style.transform = 'translateY(20px)';
        module.style.transition = 'all 0.5s ease';
        observer.observe(module);
    });
}

// Helper function for number animation
function animateNumber(element, target, duration) {
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(start + (target - start) * easeOutQuart);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(update);
}

// ===== ENHANCED SMOOTH SCROLL WITH OFFSET =====
function enhancedSmoothScroll(target, offset = 80) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;
    
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// ===== EXPORT FOR MODULE USE =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initScrollAnimations,
        initCounters,
        showNotification,
        debounce,
        throttle,
        initScrollProgressBar,
        initMagneticElements,
        initPremiumCardEffects
    };
} 

/* ================================================================
   DEFINING MOMENTS — SWIPER SLIDER ENGINE
   All screen sizes: Swiper.js powered slider with chevron nav
   ================================================================ */
(function initDefiningMomentsSwiper() {
    'use strict';

    var wrap     = document.querySelector('.dm3-wrap');
    if (!wrap) return;

    var stage    = wrap.querySelector('.dm3-stage');
    var panels   = Array.from(wrap.querySelectorAll('.dm3-panel'));
    var dots     = Array.from(wrap.querySelectorAll('.dm3-fs-dot'));
    var railFill = wrap.querySelector('.dm3-rail-fill');
    var fsFill   = wrap.querySelector('.dm3-fs-fill');
    var cntN     = wrap.querySelector('.dm3-cnt-n');
    var eraText  = wrap.querySelector('.dm3-era-text');
    var canvas   = wrap.querySelector('.dm3-canvas');
    var mobileMq = window.matchMedia('(max-width: 768px)');

    var NUM_PANELS   = panels.length;
    var currentIndex = 0;

    // var eraLabels = [
    //     'GENESIS', 'FOUNDATION', 'MOMENTUM', 'PIONEERING',
    //     'EXPANSION', 'INNOVATION', 'TRANSFORMATION', 'MATURATION',
    //     'ACCELERATION', 'CONVERGENCE', 'PRESENT', 'LEGACY'
    // ];

    /* Add swiper-slide class to all panels before Swiper init */
    panels.forEach(function(p) { p.classList.add('swiper-slide'); });

    /* ── Activate a panel: dots, counter, era pill, progress ── */
    function activatePanel(idx) {
        panels.forEach(function(p, i) {
            p.classList.toggle('active', i === idx);
        });
        dots.forEach(function(d, i) {
            d.classList.toggle('active', i === idx);
            d.classList.toggle('passed', i < idx);
        });
        if (cntN)    cntN.textContent = String(idx + 1).padStart(2, '0');
        if (eraText && eraLabels[idx]) eraText.textContent = eraLabels[idx];

        var pct = ((idx / Math.max(NUM_PANELS - 1, 1)) * 100).toFixed(1);
        if (railFill) railFill.style.width = pct + '%';
        if (fsFill)   fsFill.style.width   = pct + '%';
        currentIndex = idx;

        /* Trigger finale stat bars */
        var panel = panels[idx];
        if (panel && panel.classList.contains('dm3-finale')) {
            panel.classList.add('active');
            panel.querySelectorAll('.dm3-f-stat-bar span').forEach(function(bar) {
                var fstat = bar.closest('.dm3-f-stat');
                if (fstat) {
                    var fw = fstat.getAttribute('style') &&
                             fstat.getAttribute('style').match(/--fw:\s*([^;]+)/);
                    bar.style.width = fw ? fw[1].trim() : '75%';
                }
            });
        }
    }

    /* ── Guard: require Swiper library ── */
    if (typeof Swiper === 'undefined') {
        console.warn('Swiper not loaded — Defining Moments slider disabled.');
        activatePanel(0);
        return;
    }

    /* ── Init Swiper ── */
    var swiperInstance = new Swiper('.dm3-swiper', {
        slidesPerView: 1,
        speed: 650,
        autoHeight: mobileMq.matches,
        allowTouchMove: true,
        grabCursor: true,
        observer: true,
        observeParents: true,
        keyboard: { enabled: true },
        navigation: {
            nextEl: '.dm3-nav-next',
            prevEl: '.dm3-nav-prev'
        },
        a11y: {
            enabled: true,
            prevSlideMessage: 'Previous milestone',
            nextSlideMessage: 'Next milestone'
        },
        on: {
            init: function() {
                activatePanel(0);
                /* On mobile: force immediate height recalculation so the wrapper
                   adopts the first slide's content height, not the tallest slide's */
                if (mobileMq.matches) {
                    var sw = this;
                    sw.updateAutoHeight(0);
                    /* Second pass after fonts/images settle */
                    setTimeout(function() { sw.updateAutoHeight(0); }, 150);
                }
            },
            slideChange: function() {
                activatePanel(this.activeIndex);
                if (mobileMq.matches) {
                    this.updateAutoHeight(300);
                }
            }
        }
    });

    /* After all assets (fonts, images) load, recalculate height */
    if (mobileMq.matches) {
        window.addEventListener('load', function() {
            swiperInstance.updateAutoHeight(0);
        }, { once: true });
    }

    function syncMobileSwiperLayout() {
        var isMobile = mobileMq.matches;
        swiperInstance.params.autoHeight = isMobile;
        swiperInstance.update();
        if (isMobile) {
            swiperInstance.updateAutoHeight(0);
        }
    }

    if (mobileMq.addEventListener) {
        mobileMq.addEventListener('change', syncMobileSwiperLayout);
    } else if (mobileMq.addListener) {
        mobileMq.addListener(syncMobileSwiperLayout);
    }

    window.addEventListener('resize', syncMobileSwiperLayout);

    /* ── Wire filmstrip dot clicks → swiper.slideTo ── */
    dots.forEach(function(dot, i) {
        dot.addEventListener('click', function() {
            swiperInstance.slideTo(i);
        });
    });

    /* ── Constellation canvas (decorative — desktop only) ── */
    (function initConstellation() {
        if (!canvas) return;
        if (window.innerWidth <= 768) { canvas.style.display = 'none'; return; }

        var ctx = canvas.getContext('2d');
        if (!ctx) return;
        var W, H, stars;
        var cTimer = null;

        function resize() {
            W = canvas.width  = (stage ? stage.offsetWidth  : window.innerWidth);
            H = canvas.height = (stage ? stage.offsetHeight : window.innerHeight);
            buildStars();
        }

        function buildStars() {
            var n = Math.max(20, Math.floor((W * H) / 12000));
            stars = Array.from({ length: n }, function() {
                return {
                    x: Math.random() * W, y: Math.random() * H,
                    r: Math.random() * 1.4 + 0.3,
                    spd: Math.random() * 0.012 + 0.003,
                    dir: Math.random() * Math.PI * 2,
                    life: Math.random()
                };
            });
        }

        function draw() {
            if (!ctx) return;
            ctx.clearRect(0, 0, W, H);
            stars.forEach(function(s) {
                s.x += Math.cos(s.dir) * s.spd; s.y += Math.sin(s.dir) * s.spd;
                if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
                if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
                s.life += 0.004;
            });
            var maxSq = 14400;
            for (var i = 0; i < stars.length; i++) {
                for (var j = i + 1; j < stars.length; j++) {
                    var dx = stars[i].x - stars[j].x, dy = stars[i].y - stars[j].y;
                    var dSq = dx * dx + dy * dy;
                    if (dSq < maxSq) {
                        ctx.beginPath();
                        ctx.strokeStyle = 'rgba(127,166,155,' + ((1 - dSq / maxSq) * 0.12) + ')';
                        ctx.lineWidth = 0.6;
                        ctx.moveTo(stars[i].x, stars[i].y);
                        ctx.lineTo(stars[j].x, stars[j].y);
                        ctx.stroke();
                    }
                }
            }
            stars.forEach(function(s) {
                var a = 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(s.life * 3.5));
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(200,230,225,' + a + ')';
                ctx.fill();
            });
            requestAnimationFrame(draw);
        }

        resize();
        draw();
        window.addEventListener('resize', function() {
            clearTimeout(cTimer); cTimer = setTimeout(resize, 200);
        });
    }());

})();

