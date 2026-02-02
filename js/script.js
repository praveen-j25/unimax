// ========================================
// UNIMAX - Main JavaScript
// ========================================

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.querySelector(".navbar");
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }
    
    window.addEventListener("scroll", handleNavbarScroll);
    handleNavbarScroll(); // Initial check

    // ========================================
    // HAMBURGER MENU TOGGLE
    // ========================================
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            hamburger.classList.toggle("active");
            // Prevent body scroll when menu is open
            document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
        });

        // Close menu on link click (mobile)
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                hamburger.classList.remove("active");
                document.body.style.overflow = "";
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !hamburger.contains(e.target) && navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
                hamburger.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    }

    // ========================================
    // STICKY ENQUIRY BUTTON VISIBILITY
    // ========================================
    const stickyBtn = document.querySelector('.sticky-enquire');
    
    if (stickyBtn) {
        function handleStickyButton() {
            if (window.scrollY > 300) {
                stickyBtn.style.opacity = '1';
                stickyBtn.style.pointerEvents = 'auto';
            } else {
                stickyBtn.style.opacity = '0';
                stickyBtn.style.pointerEvents = 'none';
            }
        }
        
        window.addEventListener('scroll', handleStickyButton);
        handleStickyButton(); // Initial check
    }

    // ========================================
    // PRODUCT SLIDER
    // ========================================
    const slider = document.getElementById("productSlider");
    
    if (slider) {
        let autoScroll;
        let scrollAmount = 300;
        let isHovered = false;
        let isDragging = false;
        let startX;
        let scrollLeft;

        // Manual navigation buttons
        window.slideProducts = function(direction) {
            slider.scrollLeft += direction * scrollAmount;
        };

        // Auto play function
        function startAutoPlay() {
            autoScroll = setInterval(() => {
                if (!isHovered && !isDragging) {
                    // If reached end, go back to start smoothly
                    if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
                        slider.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        slider.scrollLeft += scrollAmount;
                    }
                }
            }, 3000);
        }

        // Stop autoplay
        function stopAutoPlay() {
            clearInterval(autoScroll);
        }

        // Pause on hover
        slider.addEventListener("mouseenter", () => {
            isHovered = true;
        });

        slider.addEventListener("mouseleave", () => {
            isHovered = false;
        });

        // Touch/drag support for mobile
        slider.addEventListener("mousedown", (e) => {
            isDragging = true;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            slider.style.cursor = 'grabbing';
        });

        slider.addEventListener("mouseleave", () => {
            isDragging = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener("mouseup", () => {
            isDragging = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });

        // Touch events for mobile
        slider.addEventListener("touchstart", (e) => {
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        }, { passive: true });

        slider.addEventListener("touchmove", (e) => {
            const x = e.touches[0].pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        }, { passive: true });

        // Start autoplay on page load
        startAutoPlay();
        slider.style.cursor = 'grab';
    }

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    const navHeight = navbar ? navbar.offsetHeight : 0;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.highlight-box, .product-card, .about-text, .about-highlight-text').forEach(el => {
        el.classList.add('animate-ready');
        observer.observe(el);
    });

    // ========================================
    // STATS COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = parseInt(target.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const startTime = performance.now();
                    
                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        
                        // Easing function for smooth animation
                        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                        const currentValue = Math.floor(easeOutQuart * finalValue);
                        
                        target.textContent = currentValue.toLocaleString();
                        
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            target.textContent = finalValue.toLocaleString();
                        }
                    }
                    
                    requestAnimationFrame(updateCounter);
                    statsObserver.unobserve(target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        statNumbers.forEach(stat => {
            statsObserver.observe(stat);
        });
    }

    // ========================================
    // FORM VALIDATION ENHANCEMENT
    // ========================================
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });

        // Remove error class on input
        contactForm.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('error');
            });
        });
    }

});

// ========================================
// PRODUCT FILTER FUNCTION
// ========================================
function filterProducts(category) {
    event.preventDefault();
    
    const products = document.querySelectorAll('.product-card');
    const categories = document.querySelectorAll('.sidebar-category');
    
    // Update active category
    categories.forEach(cat => {
        cat.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter products based on category
    const categoryMap = {
        'all': [],
        'workstation': [0, 1, 2], // Work Table, Vertical Cabinet, Work Bench
        'storage': [1, 2, 6], // Vertical Cabinet, Work Bench, Tools Cabinet
        'tools': [3, 4, 5] // CNC Trolley, Chip Trolley, Tools Shadow Board
    };
    
    const indicesToShow = categoryMap[category];
    
    products.forEach((product, index) => {
        if (category === 'all' || indicesToShow.includes(index)) {
            product.style.display = 'flex';
            // Re-trigger animation
            product.style.opacity = '0';
            product.style.transform = 'translateY(30px)';
            setTimeout(() => {
                product.style.transition = 'all 0.5s ease';
                product.style.opacity = '1';
                product.style.transform = 'translateY(0)';
            }, 50 + (index * 100));
        } else {
            product.style.display = 'none';
        }
    });
}

// ========================================
// SCROLL ANIMATION FOR PRODUCT CARDS
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Product cards scroll animation
    const productCards = document.querySelectorAll('.product-card');
    
    if (productCards.length > 0) {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    cardObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        productCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.transitionDelay = `${index * 0.1}s`;
            cardObserver.observe(card);
        });
    }
    
    // Hero parallax effect
    const heroSection = document.querySelector('.products-hero');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = heroSection.querySelector('.products-hero-content');
            if (heroContent && scrolled < heroSection.offsetHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / heroSection.offsetHeight) * 0.5;
            }
        });
    }
});
