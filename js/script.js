
        // PORTFOLIO JAVASCRIPT - Kennee Olivarez (FIXED)
        // ============================================

        // Tabbed navigation (clickable, no scrolling)
        // NAV CLICK
    const navButtons = document.querySelectorAll('.nav-button');

    navButtons.forEach(button => {
        button.onclick = function(e) {
            e.preventDefault();

            const sectionId = this.dataset.section;
            const section = document.getElementById(sectionId);

            // Remove active
            navButtons.forEach(btn => btn.classList.remove('active'));

            // Add active
            this.classList.add('active');

            // Scroll
            section.scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile menu
            document.getElementById('navLinks').classList.remove('active');
            document.getElementById('hamburger').classList.remove('active');
        };
    });

    

    // HAMBURGER MENU
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.onclick = () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    };

    // CONTACT FORM
    document.getElementById('contactForm').onsubmit = function(e) {
        e.preventDefault();
        alert("Thank you for your message! I'll get back to you soon 🚀");
        this.reset();
    };
        function showSection(sectionId) {
            // Hide all sections
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Remove active class from all nav buttons
            document.querySelectorAll('.nav-button').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected section
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Add active class to clicked button
            const activeButton = event?.target?.closest('.nav-button');
            if (activeButton) {
                activeButton.classList.add('active');
            }
            
            // Close mobile menu
            const navLinks = document.getElementById('navLinks');
            const hamburger = document.getElementById('hamburger');
            if (navLinks) navLinks.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        }

        // VIDEO CONTROLS AND FUNCTIONALITY
        function initVideoControls() {
            const videoItems = document.querySelectorAll('.video-item iframe');
            
            videoItems.forEach(video => {
                // Add click event to play/pause video
                video.parentElement.addEventListener('click', function(e) {
                    if (e.target === video) {
                        const src = video.src;
                        if (src.includes('autoplay=1')) {
                            video.src = src.replace('autoplay=1', 'autoplay=0');
                        } else {
                            video.src = src.replace('autoplay=0', 'autoplay=1') + '&mute=1';
                        }
                    }
                });
            });
        }

        // Initialize video gallery interactions
        function initVideoGallery() {
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            galleryItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.05)';
                });
                
                item.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                });
            });
        }

        // MAIN INITIALIZATION
        document.addEventListener('DOMContentLoaded', function() {
            // Navigation clicks (tabbed navigation)
            document.querySelectorAll('[data-section]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const sectionId = link.getAttribute('data-section');
                    showSection(sectionId);
                });
            });

            // Hamburger menu
            const hamburger = document.getElementById('hamburger');
            const navLinks = document.getElementById('navLinks');

            if (hamburger && navLinks) {
                hamburger.addEventListener('click', () => {
                    hamburger.classList.toggle('active');
                    navLinks.classList.toggle('active');
                });
            }

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.navbar')) {
                    if (navLinks) navLinks.classList.remove('active');
                    if (hamburger) hamburger.classList.remove('active');
                }
            });

            // Contact form
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const formData = new FormData(this);
                    const name = formData.get('name') || 'there';
                    
                    alert(`Thank you, ${name}! I'll get back to you soon. 🚀`);
                    this.reset();
                });
            }

            // Initialize video features
            initVideoControls();
            initVideoGallery();

            // Intersection Observer for animations
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            // Observe skill items and service items
            document.querySelectorAll('.skill-item, .service-item').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'all 0.6s ease';
                observer.observe(el);
            });
        });

        // MOBILE VIDEO OPTIMIZATION
        function optimizeMobileVideos() {
            if (window.innerWidth <= 768) {
                document.querySelectorAll('.video-item iframe').forEach(iframe => {
                    const src = iframe.src;
                    if (!src.includes('playsinline=1')) {
                        iframe.src += (src.includes('?') ? '&' : '?') + 'playsinline=1';
                    }
                });
            }
        }

        // Run mobile optimization on load and resize
        window.addEventListener('load', optimizeMobileVideos);
        window.addEventListener('resize', optimizeMobileVideos);
