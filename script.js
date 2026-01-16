document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select all elements to animate
    const animatedElements = document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-up');
    animatedElements.forEach(el => observer.observe(el));

    // Force hero items to be visible immediately if they are in viewport (failsafe)
    setTimeout(() => {
        const heroItems = document.querySelectorAll('.hero .fade-in-left, .hero .fade-in-right');
        heroItems.forEach(el => el.classList.add('visible'));
    }, 100);

    // Parallax Effect for Hero Video
    const heroVideo = document.querySelector('.hero-video-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (heroVideo && scrolled < 1000) {
            heroVideo.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
});
