// Function to load header
function loadHeader() {
    fetch('includes/header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            // Insert the header at the beginning of the body
            document.body.insertAdjacentHTML('afterbegin', data);
            
            // Re-initialize theme toggle functionality
            initThemeToggle();
            console.log('Header loaded successfully');
        })
        .catch(error => {
            console.error('Error loading header:', error);
            // Fallback: If header fails to load, show a message
            const errorDiv = document.createElement('div');
            errorDiv.style.padding = '20px';
            errorDiv.style.background = '#ffebee';
            errorDiv.style.color = '#c62828';
            errorDiv.innerHTML = 'Error loading header. Please check console for details.';
            document.body.insertAdjacentElement('afterbegin', errorDiv);
        });
}

// Function to initialize theme toggle
function initThemeToggle() {
    const switchToggle = document.getElementById('light-dark-btn');
    const html = document.documentElement;
    
    if (switchToggle) {
        const savedTheme = localStorage.getItem("lunex-light-dark");
        
        // Apply the saved theme class if it exists
        if (savedTheme) {
            html.classList.add(savedTheme);
            // Update icon based on theme
            const icon = switchToggle.querySelector('i');
            if (icon) {
                icon.className = savedTheme === 'dark-mode' ? 'ri-moon-line' : 'ri-sun-line';
            }
        }
        
        // Add event listener to switch between themes
        switchToggle.addEventListener("click", () => {
            const icon = switchToggle.querySelector('i');
            if (html.classList.contains("dark-mode")) {
                // Switch to light theme
                html.classList.remove("dark-mode");
                html.classList.add("light-mode");
                localStorage.setItem("lunex-light-dark", "light-mode");
                if (icon) icon.className = 'ri-sun-line';
            } else {
                // Switch to dark theme
                html.classList.remove("light-mode");
                html.classList.add("dark-mode");
                localStorage.setItem("lunex-light-dark", "dark-mode");
                if (icon) icon.className = 'ri-moon-line';
            }
        });
    }
}

// Call the function when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', loadHeader);
