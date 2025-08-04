/**=============================================
 * Function that handles header scroll effects
 ===============================================*/
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    const scrollThreshold = 100;

    function updateScrollState() {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState);
}

/**======================================
 * Function that handles active links
 ========================================*/
function handleActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__nav-link');

    function updateActiveLink() {
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                navLinks.forEach(link => link.classList.remove('active'));
                document.querySelector(`.header__nav-link[href="#${sectionId}"]`)?.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

/**=========================================
 * Function that handles mobile menu toggle
 ==========================================*/
function handleMobileMenu() {
    const menuToggle = document.querySelector('.header__menu-toggle');
    const nav = document.querySelector('.header__nav');
    const navLinks = document.querySelectorAll('.header__nav-link');
    const body = document.body;

    // Toggle menu when clicking the hamburger
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        body.classList.toggle('menu-open');
    });

    // Close menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            body.classList.remove('menu-open');
        });
    });
}

/**==========================================
 * Function that handles floating CTA
 ===========================================*/
function handleFloatingCTA() {
    const floatingCTA = document.querySelector('.floating-cta');
    const heroSection = document.getElementById('hero');
    const ctaSection = document.getElementById('cta');

    function updateFloatingCTAVisibility() {
        const scrollPosition = window.scrollY;
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const ctaTop = ctaSection.offsetTop;

        // Show when scrolled past hero but not yet at CTA section
        if (scrollPosition > heroBottom && scrollPosition < ctaTop - 400) {
            floatingCTA.classList.add('visible');
        } else {
            floatingCTA.classList.remove('visible');
        }
    }

    // Check visibility on initial load and scroll
    updateFloatingCTAVisibility();
    window.addEventListener('scroll', updateFloatingCTAVisibility);
}

/**==============================================
 * Function that handles replace section items
 ===============================================*/
function handleReplaceItems() {
    const replaceItems = document.querySelectorAll('.replace__item');

    replaceItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            replaceItems.forEach(i => i.classList.remove('replace__item-active'));

            // Add active class to clicked item
            item.classList.add('replace__item-active');
        });
    });
}

/**============================================
 * Function that handles testimonial slider
 =============================================*/
function handleTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonials__slide');
    const prevBtn = document.querySelector('.testimonials__arrow-prev');
    const nextBtn = document.querySelector('.testimonials__arrow-next');
    const progressBar = document.querySelector('.testimonials__progress-inner');
    const currentSlideElement = document.querySelector('.testimonials__current');

    if (!slides.length) return;

    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayInterval;
    const autoplayDelay = 6000; // 6 seconds

    // Update UI elements
    function updateSliderUI() {
        // Update progress bar
        progressBar.style.transform = `translateX(${currentSlide * 100}%)`;

        // Update current slide number (with leading zero)
        currentSlideElement.textContent = (currentSlide + 1).toString().padStart(2, '0');
    }

    // Show specific slide
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
        currentSlide = index;

        updateSliderUI();
    }

    // Handle next slide
    function nextSlide() {
        let newIndex = currentSlide + 1;
        if (newIndex >= totalSlides) {
            newIndex = 0;
        }
        showSlide(newIndex);
    }

    // Handle previous slide
    function prevSlide() {
        let newIndex = currentSlide - 1;
        if (newIndex < 0) {
            newIndex = totalSlides - 1;
        }
        showSlide(newIndex);
    }

    // Set up autoplay
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, autoplayDelay);
    }

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    // Event listeners for controls
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });

    // Pause autoplay on hover
    const testimonialSection = document.querySelector('.testimonials__showcase');
    testimonialSection.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    testimonialSection.addEventListener('mouseleave', () => {
        startAutoplay();
    });

    // Initialize slider
    showSlide(0);
    startAutoplay();
}

/**===================================================
 * Function that handles animated counter elements
 ====================================================*/
function animateCounters() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    // Counter formatter
    const formatters = {
        currency: value => `$${value}`,
        default: value => value
    };

    // Function to animate a counter
    function animateCounter(element, target, duration = 2000, format = 'default') {
        let start = 0;
        const increment = target / (duration / 16); // 60fps ≈ 16ms per frame
        const formatter = formatters[format] || formatters.default;

        function updateCounter() {
            start += increment;

            if (start < target) {
                element.textContent = formatter(Math.floor(start));
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = formatter(Math.floor(target));
            }
        }

        updateCounter();
    }

    // Create an intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counterElements = entry.target.querySelectorAll('[data-counter]');

                counterElements.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-counter'));
                    const format = counter.getAttribute('data-format') || 'default';
                    animateCounter(counter, target, 2000, format);
                });

                // Unobserve after animation starts
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections that have counters
    const counterSections = document.querySelectorAll('.animated-counters');
    counterSections.forEach(section => {
        observer.observe(section);
    });
}

/**===================================================
 * Function that initializes ScrollReveal animations
 ====================================================*/
function initScrollReveal() {
    if (typeof ScrollReveal === 'undefined') {
        console.warn('ScrollReveal is not loaded. Animations will not work.');
        return;
    }

    // Common reveal configuration
    const defaultRevealConfig = {
        distance: '50px',
        duration: 1000,
        delay: 0,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        interval: 100,
        reset: false
    };

    // Initialize ScrollReveal
    const sr = ScrollReveal(defaultRevealConfig);

    // Hero section
    sr.reveal('.hero__tag', {
        origin: 'top',
        delay: 100
    });

    sr.reveal('.hero__headline', {
        origin: 'left',
        delay: 300,
        distance: '100px'
    });

    sr.reveal('.hero__subheadline', {
        origin: 'left',
        delay: 500,
        distance: '100px'
    });

    sr.reveal('.hero__cta', {
        origin: 'left',
        delay: 700,
        distance: '100px'
    });

    sr.reveal('.hero__description', {
        origin: 'left',
        delay: 900,
        distance: '100px'
    });

    sr.reveal('.hero__frame', {
        origin: 'right',
        delay: 500,
        distance: '100px'
    });

    sr.reveal('.hero__shape-1', {
        origin: 'top right',
        delay: 800,
        distance: '100px'
    });

    sr.reveal('.hero__shape-2', {
        origin: 'bottom left',
        delay: 1000,
        distance: '100px'
    });

    sr.reveal('.hero__element', {
        delay: 1200,
        interval: 200,
        distance: '0px',
        scale: 0.5,
        opacity: 0
    });

    sr.reveal('.hero__scroll', {
        origin: 'bottom',
        delay: 1500,
        distance: '50px'
    });

    // Pain section
    sr.reveal('.pain__header', {
        delay: 200
    });

    sr.reveal('.pain__intro', {
        origin: 'left',
        delay: 300,
        distance: '100px'
    });

    sr.reveal('.pain__subtitle', {
        origin: 'left',
        delay: 400,
        distance: '100px'
    });

    sr.reveal('.pain__cost-item', {
        delay: 500,
        interval: 100,
        distance: '50px',
        scale: 0.9
    });

    sr.reveal('.pain__conclusion', {
        delay: 800,
        scale: 0.9
    });

    sr.reveal('.pain__image-wrapper', {
        origin: 'right',
        delay: 400,
        distance: '100px'
    });

    sr.reveal('.pain__highlight', {
        delay: 700,
        distance: '50px',
        origin: 'bottom'
    });

    sr.reveal('.pain__counter', {
        delay: 900,
        distance: '0px',
        scale: 0.5,
        opacity: 0
    });

    // Solution section
    sr.reveal('.solution__header', {
        delay: 200
    });

    sr.reveal('.solution__intro', {
        delay: 400,
        distance: '50px'
    });

    sr.reveal('.solution__agent', {
        delay: 500,
        interval: 150,
        distance: '50px',
        origin: 'bottom'
    });

    // Replace section
    sr.reveal('.replace__header', {
        delay: 200
    });

    sr.reveal('.replace__item', {
        interval: 100,
        delay: 400,
        distance: '50px',
        origin: 'top'
    });

    sr.reveal('.replace__graphic', {
        delay: 600
    });

    sr.reveal('.replace__cta', {
        delay: 800,
        distance: '50px',
        origin: 'bottom'
    });

    // Value section
    sr.reveal('.value__header', {
        delay: 200
    });

    sr.reveal('.value__core', {
        origin: 'left',
        delay: 300,
        distance: '100px'
    });

    sr.reveal('.value__image-mobile', {
        delay: 400,
        distance: '50px'
    });

    sr.reveal('.value__bonus', {
        origin: 'left',
        delay: 500,
        distance: '100px'
    });

    sr.reveal('.value__image-wrapper', {
        origin: 'right',
        delay: 400,
        distance: '100px'
    });

    sr.reveal('.value__target-header', {
        delay: 600
    });

    sr.reveal('.value__target-item', {
        delay: 700,
        interval: 150,
        distance: '50px',
        origin: 'bottom'
    });

    // Testimonial section
    sr.reveal('.testimonials__header', {
        delay: 200
    });

    sr.reveal('.testimonials__slide.active', {
        delay: 400,
        distance: '100px',
        origin: 'left'
    });

    sr.reveal('.testimonials__controls, .testimonials__nav', {
        delay: 600,
        distance: '50px',
        origin: 'bottom'
    });

    // CTA section
    sr.reveal('.cta__title, .cta__subtitle', {
        origin: 'left',
        delay: 300,
        distance: '100px'
    });

    sr.reveal('.cta__highlight', {
        origin: 'left',
        delay: 500,
        interval: 150,
        distance: '100px'
    });

    sr.reveal('.cta__form', {
        origin: 'right',
        delay: 400,
        distance: '100px'
    });
}

/**=====================================
 * Function that handles parallax effects
 ======================================*/
function handleParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax');

    function updateParallax() {
        const scrollPosition = window.scrollY;

        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax-speed') || 0.1;
            const offset = scrollPosition * speed;

            element.style.transform = `translateY(${offset}px)`;
        });
    }

    window.addEventListener('scroll', updateParallax);
}

/**=======================================
 * Function that initializes the website
 ========================================*/
function initLandingPage() {
    handleHeaderScroll();
    handleActiveNavLinks();
    handleMobileMenu();
    handleFloatingCTA();
    handleReplaceItems();
    handleTestimonialSlider();
    handleParallaxEffects();
    initScrollReveal();

    // Add any counter animations if they exist
    if (document.querySelector('.animated-counters')) {
        animateCounters();
    }

    // Add loaded class to body for any initial animations
    document.body.classList.add('loaded');
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initLandingPage);