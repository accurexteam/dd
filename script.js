/**
 * Diagnovix AI - Premium Interactions
 * Handles scroll animations, parallax, micro-interactions, and toast
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Feather Icons
    feather.replace();

    // 2. Demo Toast Notification
    const toast = document.getElementById('demoToast');
    if (toast) {
        setTimeout(() => {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000); // Hide after 3 seconds
        }, 1000); // Show 1 second after load
    }

    // 3. Navbar Shirnk on Scroll
    const navbar = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Initial Load Animations
    const loadElements = document.querySelectorAll('.hidden-onload');
    setTimeout(() => {
        loadElements.forEach(el => {
            // Force reflow
            void el.offsetWidth;
            el.classList.add('in-view');
        });
    }, 100);

    // 5. Scroll Reveal with Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                if (entry.target.classList.contains('scroll-grow') || entry.target.classList.contains('scroll-extend')) {
                    // It's a timeline line/dot, parent handles it
                    entry.target.closest('.timeline-step').classList.add('in-view');
                }
                // Stop observing once revealed for premium one-time animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-grow, .scroll-extend');
    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Parallax Effect
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        parallaxLayers.forEach(layer => {
            const speed = layer.getAttribute('data-speed') || 0.1;
            const yPos = -(scrolled * speed);
            layer.style.transform = `translateY(${yPos}px)`;
        });
    });

    // 7. Button Ripple Effect
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const x = e.clientX - this.getBoundingClientRect().left;
            const y = e.clientY - this.getBoundingClientRect().top;
            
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

    // 8. Cursor Subtle Magnet/Glow (Desktop only)
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const cursorGlow = document.getElementById('cursorGlow');
        cursorGlow.style.display = 'block';

        let mouseX = 0;
        let mouseY = 0;
        let glowX = 0;
        let glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth follow
        function animateCursor() {
            // Easing
            glowX += (mouseX - glowX) * 0.1;
            glowY += (mouseY - glowY) * 0.1;
            
            cursorGlow.style.left = `${glowX}px`;
            cursorGlow.style.top = `${glowY}px`;
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }
});
