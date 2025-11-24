// Quote Form EmailJS Integration
(function() {
    // Initialize EmailJS with your public key
    (function() {
        emailjs.init("m5hU5Bn0mYLOQtRB9");
    })();

    // Handle form submission
    document.addEventListener('DOMContentLoaded', function() {
        const quoteForm = document.getElementById('quoteForm');
        const formMessage = document.getElementById('formMessage');

        if (quoteForm) {
            quoteForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    service: document.getElementById('service').value,
                    budget: document.getElementById('budget').value
                };

                // Show loading message
                formMessage.innerHTML = '<div class="alert alert-info">Sending your quote request...</div>';
                
                // Send email to AdRise (admin notification)
                emailjs.send('service_clhhqhk', 'template_3t42y4m', formData)
                    .then(function(response) {
                        console.log('Admin email sent!', response.status, response.text);
                        
                        // Send auto-reply to user
                        return emailjs.send('service_clhhqhk', 'template_mdasw85', formData);
                    })
                    .then(function(response) {
                        console.log('Auto-reply sent!', response.status, response.text);
                        
                        // Show success message
                        formMessage.innerHTML = '<div class="alert alert-success">Thank you for your quote request! We will contact you soon. A confirmation email has been sent to your inbox.</div>';
                        
                        // Reset form
                        quoteForm.reset();
                        
                        // Close modal after 3 seconds
                        setTimeout(function() {
                            const modal = bootstrap.Modal.getInstance(document.getElementById('quoteModal'));
                            if (modal) {
                                modal.hide();
                            }
                            // Clear message after modal is closed
                            setTimeout(function() {
                                formMessage.innerHTML = '';
                            }, 500);
                        }, 3000);
                        
                    }, function(error) {
                        console.log('FAILED...', error);
                        
                        // Check if admin email was sent but auto-reply failed
                        if (error.text && error.text.includes('template_mdasw85')) {
                            formMessage.innerHTML = '<div class="alert alert-warning">Your quote request was received successfully! However, the confirmation email could not be sent. We will contact you soon.</div>';
                        } else {
                            formMessage.innerHTML = '<div class="alert alert-danger">Sorry, there was an error sending your quote request. Please try again or contact us directly.</div>';
                        }
                    });
            });
        }
    });
})();