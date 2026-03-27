/* ============================================
   Flora Hero Section — JavaScript
   Auto-sliding carousel with smooth transitions
   ============================================ */

const floraData = [
    {
        name: 'Dahlia',
        family: 'Asteraceae',
        description: 'The dahlia is a genus of bushy, tuberous, herbaceous perennial plants. It was declared the national flower of Mexico in 1963. The tubers were grown as a food crop by the Aztecs.',
        origin: 'Mexico',
        familyName: 'Asteraceae',
        image: 'images/dahlia.png',
    },
    {
        name: 'Gerbera',
        family: 'Asteraceae',
        description: 'Gerbera was named in honour of German botanist and medical doctor Traugott Gerber. It is very popular and widely used as a decorative garden plant or as cut flowers.',
        origin: 'South America, Africa, Asia',
        familyName: 'Asteraceae',
        image: 'images/gerbera.png',
    },
    {
        name: 'Chrysan\u200Bthemum',
        family: 'Asteraceae',
        description: 'Chrysanthemums, sometimes called mums or chrysanths, are flowering plants of the genus Chrysanthemum in the family Asteraceae.',
        origin: 'Europe and North America',
        familyName: 'Asteraceae',
        image: 'images/chrysanthemum.png',
    },
    {
        name: 'Helianthus',
        family: 'Asteraceae',
        description: 'Helianthus, the sunflowers, is a genus comprising about 70 species of annual and perennial flowering plants in the daisy family. They are known for their large, vibrant flower heads.',
        origin: 'Americas',
        familyName: 'Asteraceae',
        image: 'images/sunflower.png',
    }
];

let currentIndex = 0;
let isTransitioning = false;
let autoplayTimer = null;

// DOM Elements
const heroTitle = document.getElementById('hero-title');
const heroDescription = document.getElementById('hero-description');
const labelText = document.getElementById('label-text');
const originValue = document.getElementById('origin-value');
const familyValue = document.getElementById('family-value');
const currentImage = document.getElementById('hero-image-current');
const nextImage = document.getElementById('hero-image-next');
const pagination = document.getElementById('hero-pagination');
const thumbnailsContainer = document.getElementById('hero-thumbnails');

function getNextIndex(current) {
    return (current + 1) % floraData.length;
}

function updateThumbnails(index) {
    const next = getNextIndex(index);
    const thumbImages = [floraData[index], floraData[next]];

    thumbnailsContainer.innerHTML = '';
    thumbImages.forEach((item, i) => {
        const thumb = document.createElement('div');
        thumb.className = `hero__thumb ${i === 0 ? 'hero__thumb--active' : ''} thumb-shift`;
        thumb.setAttribute('data-index', i === 0 ? index : next);
        thumb.style.animationDelay = `${i * 0.1}s`;
        thumb.innerHTML = `<img src="${item.image}" alt="${item.name} thumbnail">`;
        thumb.addEventListener('click', () => {
            const targetIdx = parseInt(thumb.getAttribute('data-index'));
            if (targetIdx !== currentIndex && !isTransitioning) {
                goToSlide(targetIdx);
            }
        });
        thumbnailsContainer.appendChild(thumb);
    });
}

function updatePagination(index) {
    const dots = pagination.querySelectorAll('.hero__dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('hero__dot--active', i === index);
    });
}

function animateText(element, newContent, delay = 0) {
    return new Promise((resolve) => {
        setTimeout(() => {
            element.classList.add('text-exit');
            element.addEventListener('animationend', function handler() {
                element.removeEventListener('animationend', handler);
                element.textContent = newContent;
                element.classList.remove('text-exit');
                element.classList.add('text-enter');
                element.addEventListener('animationend', function handler2() {
                    element.removeEventListener('animationend', handler2);
                    element.classList.remove('text-enter');
                    resolve();
                });
            });
        }, delay);
    });
}

function animateDetail(element, newContent, delay = 0) {
    return new Promise((resolve) => {
        setTimeout(() => {
            element.classList.add('detail-exit');
            element.addEventListener('animationend', function handler() {
                element.removeEventListener('animationend', handler);
                element.textContent = newContent;
                element.classList.remove('detail-exit');
                element.classList.add('detail-enter');
                element.addEventListener('animationend', function handler2() {
                    element.removeEventListener('animationend', handler2);
                    element.classList.remove('detail-enter');
                    resolve();
                });
            });
        }, delay);
    });
}

function transitionImage(newSrc) {
    return new Promise((resolve) => {
        // Preload the next image
        const preloader = new Image();
        preloader.src = newSrc;
        preloader.onload = () => {
            nextImage.src = newSrc;

            // Start exit animation on current
            currentImage.classList.remove('hero__image--current');
            currentImage.classList.add('hero__image--exit');

            // Start enter animation on next
            nextImage.classList.remove('hero__image--next');
            nextImage.classList.add('hero__image--enter');

            // Wait for animation to complete
            setTimeout(() => {
                // Swap images: next becomes current
                currentImage.src = newSrc;
                currentImage.classList.remove('hero__image--exit');
                currentImage.classList.add('hero__image--current');
                currentImage.style.opacity = '1';
                currentImage.style.transform = 'translateX(0) scale(1)';

                nextImage.classList.remove('hero__image--enter');
                nextImage.classList.add('hero__image--next');
                nextImage.style.opacity = '0';
                nextImage.style.transform = 'translateX(80px) scale(0.9)';

                resolve();
            }, 900);
        };
        // If image is cached
        if (preloader.complete) {
            preloader.onload();
        }
    });
}

async function goToSlide(index) {
    if (isTransitioning || index === currentIndex) return;
    isTransitioning = true;

    const data = floraData[index];

    // Run all animations in parallel
    const animations = [
        transitionImage(data.image),
        animateText(heroTitle, data.name, 0),
        animateText(heroDescription, data.description, 80),
        animateText(labelText, data.family, 30),
        animateDetail(originValue, data.origin, 150),
        animateDetail(familyValue, data.familyName, 200),
    ];

    // Update thumbnails and pagination immediately
    updatePagination(index);

    // Wait a tiny bit then update thumbnails with slide animation
    setTimeout(() => updateThumbnails(index), 300);

    await Promise.all(animations);

    currentIndex = index;
    isTransitioning = false;

    // Restart autoplay
    startAutoplay();
}

function nextSlide() {
    const next = getNextIndex(currentIndex);
    goToSlide(next);
}

function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
        nextSlide();
    }, 3000);
}

function stopAutoplay() {
    if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
    }
}

// Pagination dot click handlers
pagination.querySelectorAll('.hero__dot').forEach((dot) => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        goToSlide(index);
    });
});

// Initialize
function init() {
    const data = floraData[0];
    heroTitle.textContent = data.name;
    heroDescription.textContent = data.description;
    labelText.textContent = data.family;
    originValue.textContent = data.origin;
    familyValue.textContent = data.familyName;
    currentImage.src = data.image;
    currentImage.alt = data.name;

    updatePagination(0);
    updateThumbnails(0);

    // Preload all images
    floraData.forEach(item => {
        const img = new Image();
        img.src = item.image;
    });

    // Start autoplay after initial animations complete
    setTimeout(() => {
        startAutoplay();
    }, 2000);
}

// Pause autoplay on hover
document.getElementById('hero').addEventListener('mouseenter', stopAutoplay);
document.getElementById('hero').addEventListener('mouseleave', startAutoplay);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const prev = (currentIndex - 1 + floraData.length) % floraData.length;
        goToSlide(prev);
    }
});

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
