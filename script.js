/**
 * Galaxy S25 Ultra - World of Haeun
 * Interactive Page Controller (Pure Standard JavaScript)
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. GNB Mobile Toggle (Hamburger Menu)
    const menuToggle = document.getElementById('menu-toggle');
    const gnbNav = document.getElementById('gnb-nav');
    const gnbLinks = document.querySelectorAll('.gnb-link');

    if (menuToggle && gnbNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            gnbNav.classList.toggle('active');
            
            // Toggle body scrolling when menu is active
            if (gnbNav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close GNB when link clicked (Mobile)
        gnbLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                gnbNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Header Scroll Effect (Sticky & Blurred background)
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. IntersectionObserver for Slide-in & Fade-in Animations (On-Device AI Section)
    const animatedRows = document.querySelectorAll('.ai-feature-row');

    const animationOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger animation once
            }
        });
    }, animationOptions);

    animatedRows.forEach(row => {
        animationObserver.observe(row);
    });

    // 4. Parallax Zoom-in Effect (Wind - Camera Zoom Section)
    const windSection = document.getElementById('wind');
    const zoomImg = document.getElementById('zoom-img');

    if (windSection && zoomImg) {
        window.addEventListener('scroll', () => {
            const rect = windSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Check if section is visible in viewport
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Calculate percentage of section scroll progress (0 to 1)
                const totalHeight = rect.height + windowHeight;
                const progress = (windowHeight - rect.top) / totalHeight;

                // Restrict progress between 0 and 1
                const clampedProgress = Math.max(0, Math.min(1, progress));

                // Scale image from 1 to 1.35 based on progress
                const scaleValue = 1 + (clampedProgress * 0.35);
                zoomImg.style.transform = `scale(${scaleValue})`;
            }
        });
    }

    // 5. Active Link Highlight in Header based on current section scroll
    const sections = document.querySelectorAll('section, footer');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100; // Offset for sticky GNB

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        gnbLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});
