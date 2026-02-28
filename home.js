
// Loading element
const loading = document.getElementById('loading');
const loadingText = document.getElementById('loadingText');

// Handle link clicks with animation
function handleLinkClick(event, page) {
    // Prevent default link behavior temporarily
    event.preventDefault();

    // Get the href
    const href = event.currentTarget.getAttribute('href');

    // Show loading animation
    loading.style.display = 'flex';

    // Change loading text based on page
    if (page === 'gadgets') {
        loadingText.textContent = 'LOADING GADGETS...';
    } else {
        loadingText.textContent = 'LOADING INFO...';
    }

    // Add a small delay for animation effect
    setTimeout(() => {
        // Navigate to the page
        window.location.href = href;
    }, 800); // 800ms delay for animation

    return false;
}

// Touch events for mobile
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('touchstart', function () {
        this.style.transform = 'scale(0.98)';
    });
    button.addEventListener('touchend', function () {
        this.style.transform = '';
    });
});

// Prefetch pages for faster loading (optional)
function prefetchPage(url) {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
}

// Prefetch both pages
window.onload = function () {
    prefetchPage('gadgets.html');
    prefetchPage('info.html');

    // Remove blackout after animation (just to be safe)
    setTimeout(() => {
        const blackout = document.querySelector('.blackout');
        if (blackout) {
            blackout.style.display = 'none';
        }
    }, 2000);
};
