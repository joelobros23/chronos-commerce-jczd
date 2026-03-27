document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = mainNav ? mainNav.querySelectorAll('a') : [];

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav-open');
            mobileMenuToggle.classList.toggle('menu-active');
            // Toggle aria-expanded for accessibility
            const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true' || false;
            mobileMenuToggle.setAttribute('aria-expanded', !expanded);
        });

        // Close menu when a link is clicked (for single-page navigation)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('nav-open')) {
                    mainNav.classList.remove('nav-open');
                    mobileMenuToggle.classList.remove('menu-active');
                    mobileMenuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }


    // 2. Simple Animations: Scroll-reveal for elements
    // Elements with data-animate-on-scroll will fade in when they enter the viewport
    const animateOnScrollElements = document.querySelectorAll('[data-animate-on-scroll]');

    if (animateOnScrollElements.length > 0) {
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            threshold: 0.1 // 10% of element visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    observer.unobserve(entry.target); // Stop observing once revealed
                }
            });
        }, observerOptions);

        animateOnScrollElements.forEach(element => {
            observer.observe(element);
        });
    }

    // 3. Form Handling: Example for a "Sell Item" form
    const sellItemForm = document.getElementById('sellItemForm');
    if (sellItemForm) {
        const itemNameInput = document.getElementById('item-name');
        const itemEraSelect = document.getElementById('item-era');
        const itemDescriptionTextarea = document.getElementById('item-description');
        const itemPriceInput = document.getElementById('item-price');
        const formMessageDiv = document.getElementById('form-message');

        sellItemForm.addEventListener('submit', async (event) => {
            event.preventDefault(); // Prevent default form submission

            // Clear previous messages
            if (formMessageDiv) {
                formMessageDiv.textContent = '';
                formMessageDiv.className = 'form-message'; // Reset class
            }

            let isValid = true;
            const errors = [];

            // Simple client-side validation
            if (!itemNameInput || itemNameInput.value.trim() === '') {
                isValid = false;
                errors.push('Item Name is required.');
                itemNameInput.classList.add('error');
            } else {
                itemNameInput.classList.remove('error');
            }

            if (!itemEraSelect || itemEraSelect.value === '') {
                isValid = false;
                errors.push('Please select an Era.');
                itemEraSelect.classList.add('error');
            } else {
                itemEraSelect.classList.remove('error');
            }

            if (!itemDescriptionTextarea || itemDescriptionTextarea.value.trim().length < 10) {
                isValid = false;
                errors.push('Description must be at least 10 characters.');
                itemDescriptionTextarea.classList.add('error');
            } else {
                itemDescriptionTextarea.classList.remove('error');
            }

            const price = parseFloat(itemPriceInput ? itemPriceInput.value : '0');
            if (isNaN(price) || price <= 0) {
                isValid = false;
                errors.push('Price must be a positive number.');
                if (itemPriceInput) itemPriceInput.classList.add('error');
            } else {
                if (itemPriceInput) itemPriceInput.classList.remove('error');
            }


            if (!isValid) {
                if (formMessageDiv) {
                    formMessageDiv.textContent = 'Please correct the following errors: ' + errors.join(' ');
                    formMessageDiv.classList.add('error-message');
                }
                return;
            }

            // Simulate form submission
            if (formMessageDiv) {
                formMessageDiv.textContent = 'Submitting your item...';
                formMessageDiv.classList.add('loading-message');
            }

            try {
                // In a real application, you would send this data to a server
                // const response = await fetch('/api/sell-item', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({
                //         name: itemNameInput.value,
                //         era: itemEraSelect.value,
                //         description: itemDescriptionTextarea.value,
                //         price: price
                //     })
                // });

                // const result = await response.json();

                await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

                if (formMessageDiv) {
                    formMessageDiv.textContent = `Success! Your "${itemNameInput.value}" from the ${itemEraSelect.value} era is now listed for ${price.toFixed(2)} Chronos Credits!`;
                    formMessageDiv.classList.remove('loading-message');
                    formMessageDiv.classList.add('success-message');
                }

                // Clear the form
                if (itemNameInput) itemNameInput.value = '';
                if (itemEraSelect) itemEraSelect.value = '';
                if (itemDescriptionTextarea) itemDescriptionTextarea.value = '';
                if (itemPriceInput) itemPriceInput.value = '';

            } catch (error) {
                console.error('Submission error:', error);
                if (formMessageDiv) {
                    formMessageDiv.textContent = 'An error occurred during submission. Please try again later.';
                    formMessageDiv.classList.remove('loading-message');
                    formMessageDiv.classList.add('error-message');
                }
            }
        });
    }

    // 4. Era Filtering Logic (for an item listing page)
    const eraFilterButtons = document.querySelectorAll('.era-filter-btn');
    const itemListContainer = document.getElementById('item-list-container');

    if (eraFilterButtons.length > 0 && itemListContainer) {
        const itemCards = itemListContainer.querySelectorAll('.item-card');

        eraFilterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove 'active' class from all buttons
                eraFilterButtons.forEach(btn => btn.classList.remove('active'));
                // Add 'active' class to the clicked button
                button.classList.add('active');

                const filterEra = button.dataset.era; // e.g., "ancient", "futuristic", "all"

                itemCards.forEach(card => {
                    const cardEra = card.dataset.era;
                    if (filterEra === 'all' || cardEra === filterEra) {
                        card.style.display = 'block'; // Or 'flex', 'grid' depending on your CSS
                        setTimeout(() => card.classList.add('show'), 10); // Trigger transition
                    } else {
                        card.classList.remove('show');
                        // Hide after transition, if any, for better UX.
                        // For simplicity, we just hide it immediately here.
                        card.style.display = 'none';
                    }
                });
            });
        });

        // Initialize by showing all or a default era
        // Trigger click on the 'all' button if it exists, otherwise the first one.
        const defaultFilterButton = document.querySelector('.era-filter-btn[data-era="all"]') || eraFilterButtons[0];
        if (defaultFilterButton) {
            defaultFilterButton.click();
        }
    }

    // 5. Dynamic Clock/Time Display (Chronos Commerce theme)
    const timeDisplayElement = document.getElementById('current-chronos-time');
    if (timeDisplayElement) {
        function updateChronosTime() {
            const now = new Date();
            const options = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            };
            const timeString = now.toLocaleDateString('en-US', options);
            timeDisplayElement.textContent = `Current Chronos Flow: ${timeString} Galactic Standard`;
        }
        updateChronosTime(); // Initial update
        setInterval(updateChronosTime, 1000); // Update every second
    }

});