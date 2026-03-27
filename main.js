// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Initialize animations
  initFragHero();
  initScrollAnimations();
  initInteractions();
});

function initFragHero() {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Navbar drops down
  tl.from(".navbar", { y: -60, opacity: 0, duration: 1 });

  // Hero headline lines reveal (clip from bottom, dramatic)
  tl.from(".frag-line", {
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "power4.out"
  }, "-=0.4");

  // Blob fades in with bloom
  tl.from(".frag-blob", {
    scale: 0,
    opacity: 0,
    duration: 1.5,
    ease: "power2.out"
  }, "-=1.2");

  // Spinning badge pops in
  tl.from(".frag-spin-badge", {
    scale: 0,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(2)"
  }, "-=0.8");

  // All remaining gs-hero-items float up sequentially
  tl.from(".gs-hero-item", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power3.out"
  }, "-=0.6");

  // Offer pill bounces in
  tl.from(".frag-offer-pill", {
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    ease: "back.out(2)"
  }, "-=0.4");

  // Explore button
  tl.from(".frag-explore-btn", {
    scale: 0.5,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.5)"
  }, "-=0.3");

  // Circular images float with a gentle pulse
  gsap.to(".left-circle", {
    y: -12,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
  gsap.to(".right-circle", {
    y: 12,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // Scroll Parallax
  gsap.to(".frag-headline-wrap", {
    scrollTrigger: {
      trigger: ".frag-hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    },
    y: -80
  });
}

function initScrollAnimations() {
  // Common Fade Up
  gsap.utils.toArray('.gs-fade-up').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  // Staggered Fade Up (Grids)
  gsap.utils.toArray('.gs-stagger').forEach((container) => {
    const items = container.children;
    gsap.from(items, {
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    });
  });

  // Fade Right
  gsap.utils.toArray('.gs-fade-right').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      x: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  // Fade Left
  gsap.utils.toArray('.gs-fade-left').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      x: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  // Text Reveal (Philosophy text)
  gsap.utils.toArray('.gs-text-reveal').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  });

  // Parallax effect on hero image on scroll
  gsap.to(".hero-image", {
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    },
    y: 100,
    scale: 1.05
  });
}

function initInteractions() {
  // Category Pill Interactivity
  const categoryPills = document.querySelectorAll('.category-pill');
  categoryPills.forEach(pill => {
    pill.addEventListener('mouseenter', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      categoryPills.forEach(p => {
          const btn = p.querySelector('.icon-circle');
          if(btn) btn.classList.remove('dark');
      });
      
      pill.classList.add('active');
      const btn = pill.querySelector('.icon-circle');
      if(btn) btn.classList.add('dark');
    });
  });

  // Exquisite Filters Interactivity
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if(btn.classList.contains('dark')) return; // ignore the "Show More" dark btn
      filterBtns.forEach(b => {
          if(!b.classList.contains('dark')) b.classList.remove('active');
      });
      btn.classList.add('active');
    });
  });

  // Best Sellers Hover States
  const pillProducts = document.querySelectorAll('.pill-product');
  pillProducts.forEach(pill => {
    pill.addEventListener('mouseenter', () => {
      pillProducts.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
}
