// Page Loader Script - Show only when navigating to new pages
(function() {
    const loader = document.getElementById('pageLoader');
    
    if (!loader) {
        return;
    }
    
    // Hide loader by default (don't show on initial page load)
    loader.classList.add('hidden');
    
    // Hide loader function
    function hideLoader() {
        if (loader) {
            loader.classList.add('hidden');
        }
    }
    
    // Track if this is a navigation (not initial load)
    let navigationTimeout;
    
    // Show loader on navigation
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link && link.href) {
            const isDataToggle = link.getAttribute('data-bs-toggle');
            const isModal = link.getAttribute('data-bs-target');
            const isExternal = link.target === '_blank';
            const isHash = link.href.includes('#');
            
            if (!isDataToggle && !isModal && !isExternal && !isHash) {
                if (link.href.includes(window.location.hostname) || link.href.startsWith('/') || !link.href.includes('://')) {
                    // Check if navigating to a different page
                    const currentPageName = window.location.pathname.split('/').pop() || 'index.html';
                    const linkPageName = link.href.split('/').pop() || 'index.html';
                    
                    if (currentPageName !== linkPageName) {
                        if (loader) {
                            loader.classList.remove('hidden');
                        }
                        
                        // Clear any existing timeout
                        if (navigationTimeout) {
                            clearTimeout(navigationTimeout);
                        }
                        
                        // Hide loader after 4 seconds
                        navigationTimeout = setTimeout(() => {
                            hideLoader();
                        }, 4000);
                    }
                }
            }
        }
    });
    
})();
