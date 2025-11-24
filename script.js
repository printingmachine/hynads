// Wait for the document to fully load
document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. Sticky Navbar Logic ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        // Add or remove the 'scrolled' class based on vertical scroll position
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Number Counter Animation for Stats ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 
    let animated = false;

    // Utility function to check if element is in viewport
    const isInViewport = (elem) => {
        const bounding = elem.getBoundingClientRect();
        return (
            bounding.top >= 0 &&
            bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight)
        );
    };

    const startAnimation = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                // Get the final number from the element's inner text
                const target = +counter.innerText;
                let currentVal = +counter.innerText.replace(/\D/g,''); // Get the current value (starts at 0 if no number found)
                
                // Set the starting point to 0 to make the animation visible
                if(currentVal !== 0) {
                    counter.setAttribute('data-target', target);
                    currentVal = 0;
                }
                
                // Calculate increment
                const inc = target / speed;

                if (currentVal < target) {
                    // Update the count and call the function again after a short delay
                    counter.innerText = Math.ceil(currentVal + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target; // Set to final target value
                }
            };
            updateCount();
        });
    };

    // Trigger animation when stats section is scrolled into view
    window.addEventListener('scroll', function() {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection && isInViewport(statsSection) && !animated) {
            startAnimation();
            animated = true; // Prevents re-running the animation
        }
    });

    // Note: To make the counter work flawlessly, the initial numbers in index.html
    // for the stats section should be 0, or set in the data-target attribute. 
    // The current HTML has the final numbers, and the script handles the animation based on that.
});
