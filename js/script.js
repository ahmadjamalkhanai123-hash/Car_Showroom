document.addEventListener('DOMContentLoaded', () => {

  /* ===== Mobile nav ===== */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => mainNav.classList.remove('open'))
  );

  /* ===== Hero Slider ===== */
  const slides = document.querySelectorAll('#heroSlider .slide');
  const dotsWrap = document.getElementById('sliderDots');
  let current = 0;
  let heroTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('.dot');

  function goToSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    resetHeroTimer();
  }

  function resetHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goToSlide(current + 1), 6000);
  }

  document.getElementById('nextSlide').addEventListener('click', () => goToSlide(current + 1));
  document.getElementById('prevSlide').addEventListener('click', () => goToSlide(current - 1));
  resetHeroTimer();

  /* ===== Sticky header shadow ===== */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(0,0,0,0.06)' : 'none';

    const scrollBtn = document.getElementById('scrollTop');
    scrollBtn.classList.toggle('show', window.scrollY > 500);
  });

  /* ===== Scroll to top ===== */
  document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== Inventory filter ===== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const carCards = document.querySelectorAll('.car-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      carCards.forEach(card => {
        const cats = card.dataset.cat.split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ===== Animated stat counters ===== */
  const stats = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;
    const statsSection = document.querySelector('.stats');
    const rect = statsSection.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;

    statsAnimated = true;
    stats.forEach(stat => {
      const target = parseInt(stat.dataset.count, 10);
      const duration = 1500;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        stat.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(tick);
        else stat.textContent = target;
      }
      requestAnimationFrame(tick);
    });
  }
  window.addEventListener('scroll', animateStats);
  animateStats();

  /* ===== Testimonial slider ===== */
  const testimonials = document.querySelectorAll('.testimonial');
  const tDotsWrap = document.getElementById('testimonialDots');
  let tCurrent = 0;

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    tDotsWrap.appendChild(dot);
  });
  const tDots = tDotsWrap.querySelectorAll('.dot');

  function goToTestimonial(index) {
    testimonials[tCurrent].classList.remove('active');
    tDots[tCurrent].classList.remove('active');
    tCurrent = (index + testimonials.length) % testimonials.length;
    testimonials[tCurrent].classList.add('active');
    tDots[tCurrent].classList.add('active');
  }

  setInterval(() => goToTestimonial(tCurrent + 1), 7000);

  /* ===== Contact form (demo submit) ===== */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = "Thanks! We'll get back to you within 24 hours.";
    contactForm.reset();
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterForm.querySelector('input').value = '';
    newsletterForm.querySelector('input').placeholder = 'Subscribed! ✓';
  });

  /* ===== Footer year ===== */
  document.getElementById('year').textContent = new Date().getFullYear();

});
