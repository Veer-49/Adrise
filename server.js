const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;

const server = http.createServer((req, res) => {
    // Remove query parameters from the URL
    const urlWithoutQuery = req.url.split('?')[0];
    let filePath = path.join(__dirname, urlWithoutQuery === '/' ? 'index.html' : urlWithoutQuery);
    
    // Handle URLs without extensions (serve as HTML)
    if (!path.extname(urlWithoutQuery) && urlWithoutQuery !== '/') {
        filePath = path.join(__dirname, urlWithoutQuery + '.html');
    } else if (urlWithoutQuery === '/') {
        filePath = path.join(__dirname, 'index.html');
    }
    
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.json':
            contentType = 'application/json';
            break;
        case '.png':
            contentType = 'image/png';
            break;
        case '.jpg':
        case '.jpeg':
            contentType = 'image/jpg';
            break;
        case '.svg':
            contentType = 'image/svg+xml';
            break;
        case '.woff':
            contentType = 'font/woff';
            break;
        case '.woff2':
            contentType = 'font/woff2';
            break;
        case '.ttf':
            contentType = 'font/ttf';
            break;
        case '.eot':
            contentType = 'application/vnd.ms-fontobject';
            break;
    }
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if(error.code == 'ENOENT') {
                res.writeHead(404);
                res.end('<h1>404 Not Found</h1>');
            } else {
                res.writeHead(500);
                res.end('Server Error');
            }
        } else {
            // If it's an HTML file, inject scroll functionality
            if (extname === '.html' || extname === '') {
                let htmlContent = content.toString();
                
                // Add scroll functionality before closing body tag
                const scrollScript = `
    <script>
        // Scroll to top functionality
        function initScrollToTop() {
            const backToTopBtn = document.querySelector('.back-to-top');
            
            if (!backToTopBtn) {
                setTimeout(initScrollToTop, 100);
                return;
            }
            
            // Show/hide button based on scroll position
            window.addEventListener('scroll', function() {
                if (window.scrollY > 600) {
                    backToTopBtn.classList.add('active');
                } else {
                    backToTopBtn.classList.remove('active');
                }
            });
            
            // Scroll to top when clicked
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        // Start initialization when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initScrollToTop);
        } else {
            initScrollToTop();
        }
    </script>`;
                
                // Insert before closing body tag
                if (htmlContent.includes('</body>')) {
                    htmlContent = htmlContent.replace('</body>', scrollScript + '\n</body>');
                }
                
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(htmlContent, 'utf-8');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        }
    });
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
    console.log('Press Ctrl+C to stop the server');
});
