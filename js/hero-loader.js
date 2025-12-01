// Hero Section Loading Handler
document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero-section');
    const heroVideo = document.querySelector('.hero-video');
    
    // Check if hero section exists
    if (!heroSection) return;
    
    // Function to reveal hero section
    function revealHero() {
        // Add loaded class to trigger animations
        heroSection.classList.add('loaded');
    }
    
    // Check if video is ready
    if (heroVideo) {
        // Handle video loading
        if (heroVideo.readyState >= 3) {
            // Video is already loaded
            revealHero();
        } else {
            // Wait for video to load
            heroVideo.addEventListener('loadeddata', function() {
                revealHero();
            });
            
            // Fallback timeout in case video doesn't load
            setTimeout(function() {
                if (!heroSection.classList.contains('loaded')) {
                    revealHero();
                }
            }, 3000);
        }
    } else {
        // No video present, reveal immediately
        revealHero();
    }
    
    // Additional fallback for all assets loaded
    window.addEventListener('load', function() {
        if (!heroSection.classList.contains('loaded')) {
            revealHero();
        }
    });
});
