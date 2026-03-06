// Card Stack Interaction - Reusable function
function initializeCardStack(containerSelector, cardSelector) {
    const cardsContainer = document.querySelector(containerSelector);
    if (!cardsContainer) return;

    const cards = Array.from(cardsContainer.querySelectorAll(cardSelector));
    let currentIndex = 0;

    // Initialize card states
    function updateCardStates() {
        cards.forEach((card, index) => {
            // Remove all state classes
            card.classList.remove('active', 'stacked-1', 'stacked-2', 'stacked-3', 'moved');

            // Calculate position in the loop
            let relativePosition = (index - currentIndex + cards.length) % cards.length;

            if (relativePosition === 0) {
                // Current top card
                card.classList.add('active');
                card.style.zIndex = 14;
            } else if (relativePosition === 1) {
                card.classList.add('stacked-1');
                card.style.zIndex = 13;
            } else if (relativePosition === 2) {
                card.classList.add('stacked-2');
                card.style.zIndex = 12;
            } else if (relativePosition === 3) {
                card.classList.add('stacked-3');
                card.style.zIndex = 11;
            }
        });
    }

    // Handle card clicks
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            // Only respond to clicks on the active (top) card
            let relativePosition = (index - currentIndex + cards.length) % cards.length;
            if (relativePosition === 0) {
                currentIndex = (currentIndex + 1) % cards.length;
                updateCardStates();
            }
        });
    });

    // Initialize
    updateCardStates();
}

// Initialize both card stacks
document.addEventListener('DOMContentLoaded', () => {
    initializeCardStack('.problem-cards-grid', '.problem-card');
    initializeCardStack('.solution-cards-grid', '.solution-card');
});
