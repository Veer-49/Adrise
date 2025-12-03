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
            
            console.log('Header loaded successfully');
            
            // Hide loader after header loads
            const loader = document.getElementById('pageLoader');
            if (loader) {
                loader.classList.add('hidden');
            }
        })
        .catch(error => {
            console.error('Error loading header:', error);
            
            // Hide loader on error too
            const loader = document.getElementById('pageLoader');
            if (loader) {
                loader.classList.add('hidden');
            }
            
            // Fallback: If header fails to load, show a message
            const errorDiv = document.createElement('div');
            errorDiv.style.padding = '20px';
            errorDiv.style.background = '#ffebee';
            errorDiv.style.color = '#c62828';
            errorDiv.innerHTML = 'Error loading header. Please check console for details.';
            document.body.insertAdjacentElement('afterbegin', errorDiv);
        });
}

// Theme toggle functionality removed - website is permanently in dark mode

// Set dark mode permanently
document.documentElement.classList.add('dark-mode');

// Call the function when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', loadHeader);

// Force hide loader after 5 seconds even if header is slow
setTimeout(() => {
    const loader = document.getElementById('pageLoader');
    if (loader && !loader.classList.contains('hidden')) {
        console.log('Force hiding loader after 5 second timeout');
        loader.classList.add('hidden');
    }
}, 5000);
