// Auto-play videos when they come into view
document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('video[autoplay]');

    videos.forEach(video => {
        // Try to play immediately
        video.play().catch(e => {
            console.log('Auto-play prevented, will try on interaction');
        });

        // Also try to play when video comes into view
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.play().catch(e => {
                        console.log('Could not auto-play video');
                    });
                }
            });
        }, { threshold: 0.5 });

        videoObserver.observe(video);
    });
});

// Progressive Disclosure - Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});
