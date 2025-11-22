// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const togglerMenu = document.querySelector('.toggler-menu');
    
    function toggleMenu() {
        if (!navbarCollapse || !navbarToggler) return;
        
        navbarCollapse.classList.toggle('show');
        navbarToggler.classList.toggle('active');
        document.body.classList.toggle('mobile-menu-visible');
        
        // Toggle aria-expanded for accessibility
        const isExpanded = navbarToggler.getAttribute('aria-expanded') === 'true' || false;
        navbarToggler.setAttribute('aria-expanded', !isExpanded);
    }
    
    // Add click event to the toggler menu (the span with hamburger icon)
    if (togglerMenu) {
        togglerMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });
    }
    
    // Also add click event to the button itself
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            if (!e.target.closest('.navbar-collapse') && !e.target.closest('.navbar-toggler')) {
                navbarCollapse.classList.remove('show');
                if (navbarToggler) navbarToggler.classList.remove('active');
                document.body.classList.remove('mobile-menu-visible');
                navbarToggler.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
                if (navbarToggler) navbarToggler.classList.remove('active');
                document.body.classList.remove('mobile-menu-visible');
                navbarToggler.setAttribute('aria-expanded', 'false');
            }
        });
    });
    
    // Initialize aria attributes
    if (navbarToggler) {
        navbarToggler.setAttribute('aria-expanded', 'false');
        navbarToggler.setAttribute('aria-controls', 'navbarSupportedContent');
        navbarToggler.setAttribute('aria-label', 'Toggle navigation');
    }
    
    if (navbarCollapse) {
        navbarCollapse.setAttribute('id', 'navbarSupportedContent');
    }
});
