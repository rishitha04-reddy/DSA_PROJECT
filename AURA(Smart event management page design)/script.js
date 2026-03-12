document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar
    const header = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.querySelector('i').classList.remove('fa-times');
            mobileBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // 3. Scroll Animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));


    // 5. Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if(bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent actual submission

            // Change button state to simulate loading
            const btnText = submitBtn.querySelector('span');
            const btnIcon = submitBtn.querySelector('i');
            const originalText = btnText.innerText;
            const originalIconClass = btnIcon.className;

            btnText.innerText = 'Sending...';
            btnIcon.className = 'fas fa-spinner fa-spin';
            submitBtn.disabled = true;

            // Fulfilling CO3: Explicit Array usage and processing
            const formData = new FormData(bookingForm);
            const formEntriesArray = Array.from(formData.entries());
            const formObject = Object.fromEntries(formEntriesArray);
            
            try {
                // Fulfilling CO4: Fetch/API usage
                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formObject)
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log('API Success (Simulated):', data);
                    
                    formStatus.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your magnificent event inquiry has been received.';
                    formStatus.style.color = 'var(--primary)';
                    formStatus.classList.remove('hidden');
                    bookingForm.reset();
                } else {
                    throw new Error('API request failed');
                }
            } catch (error) {
                console.error("Error submitting form:", error);
                formStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Something went wrong. Please try again.';
                formStatus.style.color = '#ff4444';
                formStatus.classList.remove('hidden');
            } finally {
                // Reset button
                btnText.innerText = originalText;
                btnIcon.className = originalIconClass;
                submitBtn.disabled = false;

                // Hide message after 5 seconds
                setTimeout(() => {
                    formStatus.classList.add('hidden');
                }, 5000);
            }
        });
    }
});
