document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.premium-navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 2. Intersection Observer for 'Framer Motion' style fade-up animations
    const fadeUpElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const fadeUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeUpElements.forEach(element => {
        fadeUpObserver.observe(element);
    });

    // 3. Intelligent Search Interaction
    const searchInput = document.querySelector('.search-input');
    const suggestionTags = document.querySelectorAll('.suggestion-tag');

    if (searchInput && suggestionTags.length > 0) {
        suggestionTags.forEach(tag => {
            tag.addEventListener('click', () => {
                searchInput.value = tag.textContent;
                searchInput.focus();
            });
        });
    }

    // Focus shortcut (Cmd+K or Ctrl+K)
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            const input = document.querySelector('.search-input') || document.getElementById('toolSearch');
            if (input) {
                e.preventDefault();
                input.focus();
            }
        }
    });

    // 4. Horizontal Scroll for Trending Carousel (Auto-marquee)
    const carousel = document.querySelector('.carousel-container');
    // Manual interaction removed for infinite loop marquee

    // 5. Theme Toggle
    const themeToggleBtn = document.querySelector('.theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const html = document.documentElement;
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', newTheme);
            
            const icon = themeToggleBtn.querySelector('i');
            if (newTheme === 'light') {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }

    // 6. Category Filtering & Hub Search
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categorySections = document.querySelectorAll('.category-section');
    const hubSearch = document.getElementById('toolSearch');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-category');
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                categorySections.forEach(section => {
                    if (category === 'all' || section.id === category) {
                        section.style.display = 'block';
                        // Trigger fade-up manually for filtered content
                        section.classList.add('visible');
                    } else {
                        section.style.display = 'none';
                    }
                });
            });
        });
    }

    if (hubSearch) {
        hubSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.coding-card');
            cards.forEach(card => {
                const title = card.querySelector('h3') ? card.querySelector('h3').textContent.toLowerCase() : '';
                const desc = card.querySelector('p') ? card.querySelector('p').textContent.toLowerCase() : '';
                card.style.display = (title.includes(query) || desc.includes(query)) ? 'flex' : 'none';
            });
        });
    }
});