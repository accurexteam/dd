document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Safe Animations Mode
    // Add js-enabled class to body so CSS can setup initial states for smooth animations
    document.body.classList.add('js-enabled');

    // Make all target elements pending animation
    const animatedElements = document.querySelectorAll('.animate-on-load, .animate-on-scroll');
    animatedElements.forEach(el => el.classList.add('pending'));

    const staggerContainers = document.querySelectorAll('.stagger-container');
    staggerContainers.forEach(container => {
        const items = container.querySelectorAll('.stagger-item');
        items.forEach(item => item.classList.add('pending'));
    });

    // 2. Trigger On Load Animations safely
    setTimeout(() => {
        const loadElements = document.querySelectorAll('.animate-on-load');
        loadElements.forEach(el => {
            el.classList.remove('pending');
        });
    }, 50);

    // 3. Setup IntersectionObserver for Scroll Animations
    // Ensure threshold matches user requirement of 0.15
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;

                // Handle regular elements
                if (target.classList.contains('animate-on-scroll')) {
                    target.classList.remove('pending');
                }

                // Handle timeline specific line growth
                if (target.classList.contains('timeline')) {
                    target.classList.add('animated');
                }

                // Handle staggered animations
                if (target.classList.contains('stagger-container')) {
                    const items = target.querySelectorAll('.stagger-item');
                    items.forEach((item, index) => {
                        // Apply stagger delay safely via inline style temporarily
                        item.style.transitionDelay = `${index * 0.1}s`;

                        // Force reflow before removing pending to ensure transition registers
                        void item.offsetWidth;

                        item.classList.remove('pending');

                        // Clean up transition delay after animation completes to avoid delay on other states like hover
                        setTimeout(() => {
                            item.style.transitionDelay = '0s';
                        }, (index * 100) + 800); // 800ms fade duration
                    });
                }

                // Unobserve once triggered (Do not reverse rule)
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    // Observe specific elements
    document.querySelectorAll('.animate-on-scroll, .stagger-container').forEach(el => {
        scrollObserver.observe(el);
    });

    // Special timeline observer to trigger the line animation
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        scrollObserver.observe(timeline);
    }
});
