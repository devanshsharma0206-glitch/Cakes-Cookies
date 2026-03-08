document.addEventListener('DOMContentLoaded', () => {
    // Initialize Feather Icons
    feather.replace({
        width: 24,
        height: 24,
        stroke: 'var(--gold)',
        'stroke-width': 1.2,
    });

    // Replace specific stars to be solid in the review section
    const stars = document.querySelectorAll('.star-filled');
    stars.forEach(star => {
        star.style.fill = 'var(--gold)';
        star.style.stroke = 'var(--gold)';
    });

    // Intersection Observer for Scroll Animations (Fade & Slide Up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animating once to keep it performant
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-slide-up').forEach(element => {
        observer.observe(element);
    });

    // Parallax Effect for Hero Background
    const heroImg = document.querySelector('.parallax-img');
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrollPos = window.pageYOffset;
        if (heroImg) {
            // Slower upward movement for parallax
            heroImg.style.transform = `translateY(${scrollPos * 0.4}px) scale(1.05)`;
        }
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrollPos * 0.2}px)`;
            heroContent.style.opacity = 1 - (scrollPos / 600);
        }

        // Sticky Footer Hide/Show on scroll to completely bottom
        const stickyFooter = document.querySelector('.sticky-footer');
        if (stickyFooter) {
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
                stickyFooter.style.opacity = '0';
                stickyFooter.style.pointerEvents = 'none';
            } else {
                stickyFooter.style.opacity = '1';
                stickyFooter.style.pointerEvents = 'auto';
            }
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});
