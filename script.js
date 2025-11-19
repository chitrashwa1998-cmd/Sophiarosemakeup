document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initPortfolioFilter();
    initLightbox();
    initBeforeAfterSliders();
    initTestimonialCarousel();
});

function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }
    });
}

function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    galleryItems.forEach(item => {
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (!lightbox || !lightboxImage || !closeBtn || !prevBtn || !nextBtn) {
        console.warn('Lightbox elements not found');
        return;
    }
    
    let currentIndex = 0;
    let visibleImages = [];

    function updateVisibleImages() {
        visibleImages = Array.from(galleryItems).filter(item => {
            return window.getComputedStyle(item).display !== 'none';
        });
    }

    function showImage(index) {
        if (visibleImages.length === 0) return;
        
        currentIndex = index;
        if (currentIndex < 0) currentIndex = visibleImages.length - 1;
        if (currentIndex >= visibleImages.length) currentIndex = 0;

        const item = visibleImages[currentIndex];
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-overlay h4');

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        if (lightboxCaption) {
            lightboxCaption.textContent = caption ? caption.textContent : '';
        }
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateVisibleImages();
            const visibleIndex = visibleImages.indexOf(item);
            showImage(visibleIndex);
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    prevBtn.addEventListener('click', () => {
        showImage(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        showImage(currentIndex + 1);
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        } else if (e.key === 'ArrowLeft') {
            showImage(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            showImage(currentIndex + 1);
        }
    });
}

function initBeforeAfterSliders() {
    const sliders = document.querySelectorAll('.before-after-slider');

    sliders.forEach(slider => {
        const handle = slider.querySelector('.slider-handle');
        const afterImage = slider.querySelector('.slider-image.after');
        
        if (!handle || !afterImage) {
            console.warn('Slider elements not found');
            return;
        }
        
        let isDragging = false;
        let currentSlider = null;

        handle.style.left = '50%';
        afterImage.style.clipPath = 'inset(0 0 0 50%)';

        function updateSlider(e, targetSlider) {
            if (!targetSlider) return;
            
            const rect = targetSlider.getBoundingClientRect();
            let x;

            if (e.type.includes('touch')) {
                if (e.touches && e.touches.length > 0) {
                    x = e.touches[0].clientX - rect.left;
                } else {
                    return;
                }
            } else {
                x = e.clientX - rect.left;
            }

            let percentage = (x / rect.width) * 100;
            percentage = Math.max(0, Math.min(100, percentage));

            const sliderHandle = targetSlider.querySelector('.slider-handle');
            const sliderAfter = targetSlider.querySelector('.slider-image.after');
            
            if (sliderHandle && sliderAfter) {
                sliderHandle.style.left = percentage + '%';
                sliderAfter.style.clipPath = `inset(0 0 0 ${percentage}%)`;
            }
        }

        function startDrag(e) {
            isDragging = true;
            currentSlider = slider;
            updateSlider(e, currentSlider);
            e.preventDefault();
        }

        function stopDrag() {
            isDragging = false;
            currentSlider = null;
        }

        function onMove(e) {
            if (!isDragging || !currentSlider) return;
            updateSlider(e, currentSlider);
            if (e.type.includes('touch')) {
                e.preventDefault();
            }
        }

        handle.addEventListener('mousedown', startDrag);
        slider.addEventListener('mousedown', startDrag);
        
        handle.addEventListener('touchstart', startDrag, { passive: false });
        slider.addEventListener('touchstart', startDrag, { passive: false });

        document.addEventListener('mousemove', onMove);
        document.addEventListener('touchmove', onMove, { passive: false });

        document.addEventListener('mouseup', stopDrag);
        document.addEventListener('touchend', stopDrag);
    });
}

function initTestimonialCarousel() {
    const track = document.querySelector('.testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonials .carousel-btn.prev');
    const nextBtn = document.querySelector('.testimonials .carousel-btn.next');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (!track || !dotsContainer || !prevBtn || !nextBtn || cards.length === 0) {
        console.warn('Testimonial carousel elements not found');
        return;
    }
    
    let currentSlide = 0;
    const totalSlides = cards.length;

    cards.forEach((card, index) => {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.carousel-dot');

    function updateCarousel() {
        cards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentSlide) {
                card.classList.add('active');
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentSlide) {
                dot.classList.add('active');
            }
        });

        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    setInterval(nextSlide, 5000);
}
