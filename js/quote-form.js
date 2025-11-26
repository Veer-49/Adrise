// Quote Form Handler - EmailJS Integration
(function() {
    console.log('Quote form script loaded');
    
    // Initialize EmailJS
    (function() {
        try {
            if (typeof emailjs !== 'undefined') {
                emailjs.init("m5hU5Bn0mYLOQtRB9");
                console.log('EmailJS initialized successfully');
            } else {
                console.error('EmailJS not loaded');
            }
        } catch (error) {
            console.error('EmailJS initialization failed:', error);
        }
    })();

    // Handle form submission. Use an init function so handler attaches
    // whether the script runs before or after DOMContentLoaded.
    function initQuoteForm() {
        console.log('Initializing quote form handler');

        const quoteForm = document.getElementById('quoteForm');
        const formMessage = document.getElementById('formMessage');

        console.log('Form found:', quoteForm);
        console.log('Message container found:', formMessage);

        if (quoteForm) {
            // Find submit button in outer scope so it's available to all handlers
            const submitBtn = quoteForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn ? submitBtn.innerHTML : '';

            // Main submit handler
            const submitHandler = function(e) {
                console.log('Form submit event triggered');
                try {
                    e.preventDefault();
                    e.stopPropagation();
                } catch (err) {
                    console.warn('Error preventing default on submit event', err);
                }
                console.log('Submit button found:', submitBtn);
                
                // Disable button and show loading state
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
                }
                
                // Show loading message
                formMessage.innerHTML = '<div class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Processing your request...</div>';
                
                // Get form data
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    service: document.getElementById('service').value,
                    budget: document.getElementById('budget').value
                };

                console.log('Form submitted with data:', formData);

                // Check if EmailJS is available
                if (typeof emailjs === 'undefined') {
                    console.error('EmailJS is not available');
                    formMessage.innerHTML = '<div class="alert alert-danger"><i class="fas fa-exclamation-triangle me-2"></i>Email service not available. Please try again later.</div>';
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    return;
                }

                // Send email to admin (template_3t42y4m)
                emailjs.send('service_clhhqhk', 'template_3t42y4m', formData)
                    .then(function(response) {
                        console.log('Admin email sent successfully!', response.status, response.text);
                        
                        // Update progress message
                        formMessage.innerHTML = '<div class="alert alert-info"><i class="fas fa-spinner fa-spin me-2"></i>Sending confirmation email...</div>';
                        
                        // Send auto-reply to user (template_mdasw85)
                        return emailjs.send('service_clhhqhk', 'template_mdasw85', formData);
                    })
                    .then(function(response) {
                        console.log('Auto-reply sent successfully!', response.status, response.text);
                        
                        // Show success message
                        formMessage.innerHTML = '<div class="alert alert-success"><i class="fas fa-check-circle me-2"></i>Thank you for your quote request! We will contact you soon.</div>';
                        
                        // Reset form
                        quoteForm.reset();
                        
                        // Re-enable button
                        if (submitBtn) {
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = originalBtnText;
                        }
                        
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
                    })
                    .catch(function(error) {
                        console.error('Failed to send email:', error);
                        formMessage.innerHTML = '<div class="alert alert-danger"><i class="fas fa-exclamation-triangle me-2"></i>Sorry, there was an error sending your request. Please try again.</div>';
                        
                        // Re-enable button
                        if (submitBtn) {
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = originalBtnText;
                        }
                    });
            };
            
            // Attach submit handler in capture phase to intercept early
            quoteForm.addEventListener('submit', submitHandler, true);

            // Also set onsubmit fallback (older browsers / inline handlers)
            quoteForm.onsubmit = function(e) {
                try {
                    submitHandler(e || window.event);
                } catch (err) {
                    console.warn('onsubmit fallback error', err);
                }
                return false;
            };

            // Prevent default on submit button click as a defensive measure
            if (submitBtn) {
                submitBtn.addEventListener('click', function(e) {
                    console.log('Submit button click intercepted');
                    try {
                        e.preventDefault();
                        e.stopPropagation();
                    } catch (err) {
                        console.warn('Error preventing default on click', err);
                    }
                    // Manually trigger form submit to ensure our handler runs
                    try {
                        quoteForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
                    } catch (err) {
                        console.warn('Error dispatching synthetic submit event', err);
                    }
                }, true);
            }
        } else {
            console.error('Quote form not found!');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initQuoteForm);
    } else {
        initQuoteForm();
    }
})();