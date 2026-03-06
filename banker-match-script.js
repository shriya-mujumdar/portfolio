// Carousel functionality with auto-advance
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const cards = Array.from(track.children);
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    const trackContainer = document.querySelector('.carousel-track-container');

    let currentIndex = 0;
    let autoAdvanceInterval;

    // Get card width dynamically based on screen size
    function getCardWidth() {
        const screenWidth = window.innerWidth;
        if (screenWidth <= 768) {
            return 370; // 350px card + 20px gap
        } else if (screenWidth <= 1024) {
            return 490; // 450px card + 40px gap
        } else if (screenWidth <= 1200) {
            return 540; // 500px card + 40px gap
        }
        return 640; // 600px card + 40px gap
    }

    // Create indicators
    cards.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('carousel-indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            goToSlide(index);
            resetAutoAdvance();
        });
        indicatorsContainer.appendChild(indicator);
    });

    const indicators = Array.from(indicatorsContainer.children);

    // Calculate center offset
    function getCenterOffset() {
        const cardWidth = getCardWidth();
        const containerWidth = trackContainer.offsetWidth;
        const centerPosition = containerWidth / 2;
        const cardCenter = cardWidth / 2;
        return centerPosition - cardCenter;
    }

    // Update carousel position
    function updateCarousel() {
        const cardWidth = getCardWidth();
        const centerOffset = getCenterOffset();
        const translateX = -(currentIndex * cardWidth) + centerOffset;
        track.style.transform = `translateX(${translateX}px)`;

        // Update card states
        cards.forEach((card, index) => {
            card.classList.toggle('active', index === currentIndex);
        });

        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }

    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    // Advance to next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % cards.length;
        updateCarousel();
    }

    // Go to previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateCarousel();
    }

    // Start auto-advance
    function startAutoAdvance() {
        autoAdvanceInterval = setInterval(nextSlide, 6000);
    }

    // Reset auto-advance (when user manually interacts)
    function resetAutoAdvance() {
        clearInterval(autoAdvanceInterval);
        startAutoAdvance();
    }

    // Handle click on cards
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if (index !== currentIndex) {
                goToSlide(index);
                resetAutoAdvance();
            }
        });
        card.style.cursor = 'pointer';
    });

    // Initialize
    updateCarousel();
    startAutoAdvance();

    // Pause on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(autoAdvanceInterval);
    });

    track.addEventListener('mouseleave', () => {
        startAutoAdvance();
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        updateCarousel();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoAdvance();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoAdvance();
        }
    });

    // Touch swipe support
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
        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                // Swiped left
                nextSlide();
            } else {
                // Swiped right
                prevSlide();
            }
            resetAutoAdvance();
        }
    }
});

// Final Product Carousel
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.final-product-cards-track');
    const cards = document.querySelectorAll('.final-product-card');
    const prevBtns = document.querySelectorAll('.carousel-nav-prev');
    const nextBtns = document.querySelectorAll('.carousel-nav-next');

    if (!cards.length || !track) return; // Exit if elements don't exist

    let currentCardIndex = 0;

    function showCard(index) {
        // Slide the track to show the current card
        track.style.transform = `translateX(-${index * 100}%)`;

        // Update indicators in all cards
        cards.forEach((card, cardIndex) => {
            const indicators = card.querySelectorAll('.final-product-indicator');
            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('active', i === index);
            });
        });

        // Update button states for all cards
        prevBtns.forEach(btn => {
            btn.disabled = index === 0;
        });
        nextBtns.forEach(btn => {
            btn.disabled = index === cards.length - 1;
        });

        currentCardIndex = index;
    }

    // Navigation button clicks for all prev buttons
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentCardIndex > 0) {
                showCard(currentCardIndex - 1);
            }
        });
    });

    // Navigation button clicks for all next buttons
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentCardIndex < cards.length - 1) {
                showCard(currentCardIndex + 1);
            }
        });
    });

    // Keyboard navigation for final product carousel
    document.addEventListener('keydown', (e) => {
        // Check if the final product carousel is in view
        const finalProductSection = document.querySelector('.final-product-section');
        if (finalProductSection) {
            const rect = finalProductSection.getBoundingClientRect();
            const inView = rect.top < window.innerHeight && rect.bottom > 0;

            if (inView) {
                if (e.key === 'ArrowLeft' && currentCardIndex > 0) {
                    showCard(currentCardIndex - 1);
                } else if (e.key === 'ArrowRight' && currentCardIndex < cards.length - 1) {
                    showCard(currentCardIndex + 1);
                }
            }
        }
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    const cardsContainer = document.querySelector('.final-product-cards-container');

    if (cardsContainer) {
        cardsContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        cardsContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) > swipeThreshold) {
                if (difference > 0 && currentCardIndex < cards.length - 1) {
                    // Swiped left - go to next
                    showCard(currentCardIndex + 1);
                } else if (difference < 0 && currentCardIndex > 0) {
                    // Swiped right - go to previous
                    showCard(currentCardIndex - 1);
                }
            }
        }
    }

    // Initialize
    showCard(0);
});
