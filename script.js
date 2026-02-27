/* =============================================
   WILD-PAW — JavaScript
   Interactivity, Animations & Effects
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================
  // 1. PARTICLE / FIREFLY SYSTEM
  // =========================================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const PARTICLE_COUNT = 60;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + .5;
      this.speedX = (Math.random() - .5) * .3;
      this.speedY = (Math.random() - .5) * .3;
      this.opacity = Math.random() * .5 + .1;
      this.fadeDir = Math.random() > .5 ? 1 : -1;
      this.glowColor = Math.random() > .7
        ? 'rgba(57,255,20,' // green glow
        : 'rgba(200,200,180,'; // warm dust
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity += this.fadeDir * .004;
      if (this.opacity > .7 || this.opacity < .05) this.fadeDir *= -1;
      if (this.x < -10 || this.x > canvas.width + 10 || this.y < -10 || this.y > canvas.height + 10) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.glowColor + this.opacity + ')';
      ctx.shadowBlur = this.size * 4;
      ctx.shadowColor = this.glowColor + this.opacity + ')';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // =========================================
  // 2. STICKY NAVBAR + BLUR ON SCROLL
  // =========================================
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // =========================================
  // 3. MOBILE MENU TOGGLE
  // =========================================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // =========================================
  // 4. SMOOTH SCROLL FOR NAV LINKS
  // =========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // =========================================
  // 5. SCROLL REVEAL ANIMATION
  // =========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // =========================================
  // 6. ADD-TO-CART ANIMATION
  // =========================================
  let cartCount = 0;
  const cartCountEl = document.getElementById('cart-count');

  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('added')) return;

      btn.classList.add('added');
      cartCount++;
      cartCountEl.textContent = cartCount;

      // Pulse the cart icon
      cartCountEl.style.transform = 'scale(1.4)';
      setTimeout(() => { cartCountEl.style.transition = 'transform .3s'; cartCountEl.style.transform = 'scale(1)'; }, 200);

      // Reset button after 2s
      setTimeout(() => { btn.classList.remove('added'); }, 2000);
    });
  });

  // =========================================
  // 7. TESTIMONIALS SLIDER
  // =========================================
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('slider-dots');
  const slides = track ? track.children : [];
  let currentSlide = 0;
  let slideInterval;

  // Build dots
  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, j) => {
      d.classList.toggle('active', j === index);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
  }

  // Auto-slide
  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }
  startAutoSlide();

  // Pause on hover
  if (track) {
    track.closest('.testimonials-slider').addEventListener('mouseenter', () => clearInterval(slideInterval));
    track.closest('.testimonials-slider').addEventListener('mouseleave', startAutoSlide);
  }

  // =========================================
  // 8. PARALLAX BACKGROUND EFFECT
  // =========================================
  const jungleBg = document.getElementById('jungle-bg');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (jungleBg) {
      jungleBg.style.transform = `translateY(${scrolled * .15}px)`;
    }
  }, { passive: true });

  // =========================================
  // 9. NEWSLETTER FORM INTERACTION
  // =========================================
  const newsletterForm = document.getElementById('newsletter-form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const btn = newsletterForm.querySelector('button');
      const originalText = btn.textContent;

      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#1A3C2A';
      btn.style.color = '#39FF14';
      input.value = '';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
      }, 3000);
    });
  }

  // =========================================
  // 10. HERO TEXT STAGGERED ANIMATION
  // =========================================
  // Already handled via CSS animation-delay, but we add an extra
  // floating effect after initial reveal:
  const heroImage = document.querySelector('.hero-image img');
  if (heroImage) {
    let floatAngle = 0;
    function floatEffect() {
      floatAngle += .015;
      const y = Math.sin(floatAngle) * 8;
      heroImage.style.transform = `rotate(-15deg) translateY(${y}px)`;
      requestAnimationFrame(floatEffect);
    }
    // Start floating after hero animation completes
    setTimeout(floatEffect, 2200);
  }

});
