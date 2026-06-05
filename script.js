// script.js - Complete with working navigation
(function() {
    'use strict';

    // ===== DOM Elements =====
    const logo = document.getElementById('logoRefresh');
    const footerLogo = document.getElementById('footerLogoRefresh');
    const siteWrapper = document.getElementById('siteWrapper');
    const errorOverlay = document.getElementById('errorPage');
    const backBtn = document.getElementById('backFromError');
    const errorBackBtn = document.getElementById('errorBackBtn');
    const mainHeader = document.getElementById('mainHeader');
    
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const detailTriggers = document.querySelectorAll('[data-detail]');
    const four04Triggers = document.querySelectorAll('.trigger-404, .btn-secondary, .social-icon, .footer-link');
    
    // Auth modal elements
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const signupModal = document.getElementById('signupModal');
    const loginModal = document.getElementById('loginModal');
    const closeModals = document.querySelectorAll('.close-modal');
    const switchToLogin = document.getElementById('switchToLogin');
    const switchToSignup = document.getElementById('switchToSignup');
    const signupBackBtn = document.getElementById('signupBackBtn');
    const loginBackBtn = document.getElementById('loginBackBtn');
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    
    // ===== State =====
    let is404Active = false;
    let isScrolling = false;

    // ===== Detail Database =====
    const detailMap = {
        // Categories
        starters: '🍤 Starters: Bruschetta (₹249), Calamari (₹299), Stuffed Mushrooms (₹279). 12 options available.',
        mains: '🍝 Mains: Truffle Pasta (₹599), Grilled Ribeye (₹1299), Salmon (₹899). 18 dishes prepared fresh.',
        desserts: '🍰 Desserts: Molten Lava (₹299), Tiramisu (₹279), Cheesecake (₹259). 10 heavenly options.',
        beverages: '🥂 Beverages: Berry Smash (₹199), Signature Cocktails, Premium Wines. 15 refreshing choices.',
        
        // Signature Dishes
        truffle_pasta: '🍝 Truffle Pasta: Handmade pasta with black truffle, parmesan cream, wild mushrooms. ₹599. ★★★★★',
        grilled_steak: '🥩 Grilled Ribeye: 300g prime ribeye, grilled to perfection, herb butter. ₹1299. ★★★★★',
        molten_lava: '🍰 Molten Lava: Dark chocolate cake with gooey center, vanilla ice cream. ₹299. ★★★★★',
        berry_smash: '🥤 Berry Smash: Fresh berries, mint, lime, and soda. ₹199. ★★★★★',
        
        // Offers
        happy_hours: '🏷️ Happy Hours: 4pm-7pm daily. 20% off on all beverages and selected starters. Code: HAPPY20',
        family_deal: '🏷️ Family Feast: Any 2 mains + 2 desserts. ₹1999 only. Save ₹599. Perfect for family of 4.',
        first_order: '🏷️ First Order: 15% off on first order. Free dessert on orders above ₹999. Code: STACKLY15',
        birthday: '🎂 Birthday Special: Free dessert + 10% off. Valid with ID proof. Must inform at booking.',
        
        // Contact Info
        hours: '🕐 Hours: Mon-Thu 11am-11pm, Fri-Sun 10am-12am. Happy Hours 4-7pm daily.',
        location: '📍 Location: chinna thirupathi, salem - 636301. Near old temple. Free parking available.',
        contact_info: '📞 Contact: +91 98765 43210, hello@stackly.com. Response within 2 hours.',
        private_dining: '🥂 Private Dining: Up to 40 guests. Custom menus. Book 48 hours ahead.',
        
        // Gallery
        gallery1: '🖼️ Grilled Ribeye Steak with herb butter and roasted vegetables.',
        gallery2: '🖼️ Truffle Pasta with parmesan cream and wild mushrooms.',
        gallery3: '🖼️ Molten Lava Cake with vanilla ice cream.',
        gallery4: '🖼️ Berry Smash Mocktail with fresh mint.',
        gallery5: '🖼️ Restaurant interior - fine dining area.',
        gallery6: '🖼️ Chef\'s Special - Lobster Thermidor.',
        
        // Testimonials
        testimonial1: '⭐ Priya K.: "The best dining experience in Salem! The truffle pasta is divine."',
        testimonial2: '⭐ Raj M.: "Incredible food and ambiance. Grilled steak cooked to perfection."',
        testimonial3: '⭐ Sarah J.: "Excellent vegetarian options! Highly recommended."',
        
        // Chef Special
        chef_special: '👨‍🍳 Lobster Thermidor: Fresh Atlantic lobster with creamy mustard sauce, herb potatoes. ₹1299. 25-30 mins.',
    };

    // ===== Helper Functions =====
    function showDetail(text) {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.textContent = text;
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.background = 'var(--white)';
        notification.style.color = 'var(--gray-800)';
        notification.style.padding = '1rem 2rem';
        notification.style.borderRadius = '50px';
        notification.style.boxShadow = 'var(--shadow-lg)';
        notification.style.borderLeft = '4px solid var(--primary)';
        notification.style.zIndex = '9999';
        notification.style.fontWeight = '500';
        notification.style.maxWidth = '400px';
        notification.style.animation = 'slideIn 0.3s ease';
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Add keyframe animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    function show404() {
        if (errorOverlay) {
            errorOverlay.classList.remove('hidden');
            is404Active = true;
            history.pushState({ error: true }, 'Error', '#404');
            document.body.style.overflow = 'hidden';
        }
    }

    function hide404() {
        if (errorOverlay && !errorOverlay.classList.contains('hidden')) {
            errorOverlay.classList.add('hidden');
            is404Active = false;
            document.body.style.overflow = '';
            if (window.location.hash === '#404') {
                history.back();
            }
        }
    }

    function openModal(modal) {
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeAllModals() {
        if (signupModal) signupModal.classList.add('hidden');
        if (loginModal) loginModal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // ===== Logo Refresh with 1.5 Second Delay =====
    function handleLogoRefresh(e) {
        e.preventDefault();
        
        // Hide all homepage content
        if (siteWrapper) {
            siteWrapper.classList.add('hidden-content');
        }
        
        // Create and show initialization message
        const msg = document.createElement('div');
        msg.textContent = '⚡ initializing stackly ...';
        msg.style.position = 'fixed';
        msg.style.top = '50%';
        msg.style.left = '50%';
        msg.style.transform = 'translate(-50%, -50%)';
        msg.style.background = 'linear-gradient(135deg, #ff6b6b, #4ecdc4)';
        msg.style.color = 'white';
        msg.style.padding = '1.5rem 3rem';
        msg.style.borderRadius = '60px';
        msg.style.fontWeight = '600';
        msg.style.fontSize = '1.5rem';
        msg.style.zIndex = '3000';
        msg.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
        msg.style.border = '2px solid white';
        document.body.appendChild(msg);

        // Reload after 1.5 seconds
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    }

    // Attach logo refresh
    if (logo) {
        logo.addEventListener('click', handleLogoRefresh);
    }
    
    if (footerLogo) {
        footerLogo.addEventListener('click', handleLogoRefresh);
    }

    // ===== Scroll to Section =====
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const headerOffset = 100;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // ===== Event Handlers =====
    function handleNavClick(e) {
        e.preventDefault();
        const section = this.getAttribute('data-section');
        
        // Update active class
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        // Scroll to section
        scrollToSection(section);
        
        // Show section detail
        if (section === 'home') {
            showDetail('🏠 Welcome to Stackly - Premium dining experience');
        } else if (section === 'menu') {
            showDetail('🍽️ Our Menu: Starters, Mains, Desserts, Beverages');
        } else if (section === 'dashboard') {
            showDetail('📊 Dashboard: Special offers and deals');
        } else if (section === 'contact') {
            showDetail('📞 Contact us: Location, hours, and contact info');
        } else if (section === 'gallery') {
            showDetail('🖼️ Gallery: Beautiful dishes and restaurant moments');
        } else if (section === 'reviews') {
            showDetail('⭐ Reviews: What our customers say about us');
        }
    }

    function handleDetailClick(e) {
        const key = this.getAttribute('data-detail');
        if (key && detailMap[key]) {
            showDetail(detailMap[key]);
        }
        e.preventDefault?.();
    }

    function handle404Click(e) {
        e.preventDefault();
        show404();
    }

    // ===== Auth Modal Handlers =====
    if (signupBtn) {
        signupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(signupModal);
        });
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(loginModal);
        });
    }

    closeModals.forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    if (signupBackBtn) {
        signupBackBtn.addEventListener('click', closeAllModals);
    }

    if (loginBackBtn) {
        loginBackBtn.addEventListener('click', closeAllModals);
    }

    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            closeAllModals();
            openModal(loginModal);
        });
    }

    if (switchToSignup) {
        switchToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            closeAllModals();
            openModal(signupModal);
        });
    }

    // Form submissions
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showDetail('✅ Account created successfully! Welcome to stackly.');
            closeAllModals();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showDetail('✅ Login successful! Welcome back.');
            closeAllModals();
        });
    }

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === signupModal || e.target === loginModal) {
            closeAllModals();
        }
    });

    // ===== Attach Event Listeners =====
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Detail triggers
    detailTriggers.forEach(el => {
        el.addEventListener('click', handleDetailClick);
    });
    
    // 404 triggers
    four04Triggers.forEach(btn => {
        btn.addEventListener('click', handle404Click);
    });

    // ===== 404 Handlers =====
    if (backBtn && errorOverlay) {
        backBtn.addEventListener('click', hide404);
    }

    if (errorBackBtn && errorOverlay) {
        errorBackBtn.addEventListener('click', hide404);
    }

    if (errorOverlay) {
        errorOverlay.addEventListener('click', function(e) {
            if (e.target === errorOverlay) hide404();
        });
    }

    // Keyboard handlers
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (is404Active) {
                hide404();
            }
            if (!signupModal?.classList.contains('hidden') || !loginModal?.classList.contains('hidden')) {
                closeAllModals();
            }
        }
    });

    // Browser back button
    window.addEventListener('popstate', function(event) {
        if (is404Active) {
            hide404();
        }
        if (!signupModal?.classList.contains('hidden') || !loginModal?.classList.contains('hidden')) {
            closeAllModals();
        }
    });

    // Handle initial #404 hash
    if (window.location.hash === '#404' && errorOverlay) {
        show404();
    }

    // ===== Fixed Header Scroll Effect =====
    if (mainHeader) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                mainHeader.classList.add('scrolled');
            } else {
                mainHeader.classList.remove('scrolled');
            }
            
            // Update active nav link based on scroll position
            if (!isScrolling) {
                const sections = ['home', 'menu', 'dashboard', 'contact', 'gallery', 'reviews'];
                let current = '';
                
                sections.forEach(section => {
                    const element = document.getElementById(section);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        if (rect.top <= 150 && rect.bottom >= 150) {
                            current = section;
                        }
                    }
                });
                
                if (current) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('data-section') === current) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }

    // ===== Initialize =====
    function init() {
        showDetail('✨ Welcome to Stackly. Click any card to view details.');
        
        // Set home as active by default
        const homeLink = document.querySelector('[data-section="home"]');
        if (homeLink) {
            navLinks.forEach(l => l.classList.remove('active'));
            homeLink.classList.add('active');
        }
    }

    init();

    // ===== Prevent default for empty links =====
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', e => e.preventDefault());
    });

})();