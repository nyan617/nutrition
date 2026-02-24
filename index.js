// index.js — animations and interactions for demo
document.addEventListener('DOMContentLoaded', () => {
  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Intersection observer for reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.reveal, .card, .why-card, .pricing-card, .testimonial-card, .section-title').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });

  // Testimonial marquee: auto-loop + click/drag control
  const marquee = document.querySelector('.testimonial-marquee');
  const track = marquee ? marquee.querySelector('.testimonial-grid') : null;
  if (marquee && track) {
    let offset = 0;
    let lastTime = performance.now();
    let dragStartX = 0;
    let dragStartOffset = 0;
    let isDragging = false;
    let isPaused = false;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function getLoopDistance() {
      return track.scrollWidth / 2;
    }

    function normalizeOffset(loopDistance) {
      while (offset >= loopDistance) offset -= loopDistance;
      while (offset < 0) offset += loopDistance;
    }

    function render() {
      track.style.transform = `translateX(${-offset}px)`;
    }

    function animate(now) {
      const loopDistance = getLoopDistance();
      const dt = now - lastTime;
      lastTime = now;

      // 40px/sec keeps motion smooth but readable
      if (!isPaused && !isDragging && !prefersReducedMotion && loopDistance > 0) {
        offset += (dt / 1000) * 40;
        normalizeOffset(loopDistance);
        render();
      }
      requestAnimationFrame(animate);
    }

    function startDrag(clientX) {
      isDragging = true;
      isPaused = true;
      dragStartX = clientX;
      dragStartOffset = offset;
      marquee.classList.add('dragging');
    }

    function moveDrag(clientX) {
      if (!isDragging) return;
      const loopDistance = getLoopDistance();
      offset = dragStartOffset - (clientX - dragStartX);
      if (loopDistance > 0) normalizeOffset(loopDistance);
      render();
    }

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      isPaused = false;
      marquee.classList.remove('dragging');
    }

    marquee.addEventListener('mousedown', (e) => {
      startDrag(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      moveDrag(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      endDrag();
    });

    marquee.addEventListener('mouseleave', () => {
      endDrag();
    });

    marquee.addEventListener('mouseenter', () => {
      isPaused = true;
    });

    marquee.addEventListener('mouseleave', () => {
      if (!isDragging) isPaused = false;
    });

    marquee.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      startDrag(e.touches[0].clientX);
    }, {passive: true});

    marquee.addEventListener('touchmove', (e) => {
      if (!e.touches.length) return;
      moveDrag(e.touches[0].clientX);
    }, {passive: true});

    marquee.addEventListener('touchend', () => {
      endDrag();
    });

    marquee.addEventListener('touchcancel', () => {
      endDrag();
    });

    render();
    requestAnimationFrame(animate);
  }

  // Click ripple effect for buttons and service-card back "Book now" links
  document.querySelectorAll('button, .card-back .btn-explore').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const r = document.createElement('span');
      r.className = 'ripple';
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.style.width = r.style.height = size + 'px';
      r.style.left = (e.clientX - rect.left - size/2) + 'px';
      r.style.top = (e.clientY - rect.top - size/2) + 'px';
      btn.appendChild(r);
      setTimeout(()=> r.remove(),600);
    });
  });

  // FAQ accordion behavior
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  if (faqItems.length) {
    faqItems[0].classList.add('is-open');

    faqItems.forEach((item) => {
      const question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        faqItems.forEach((i) => i.classList.remove('is-open'));
        if (!isOpen) item.classList.add('is-open');
      });
    });
  }

  // Parallax-like subtle movement removed - hero image no longer exists
  // Toggle navbar opaque state when scrolling past hero
  const nav = document.querySelector('header nav');
  const hero = document.querySelector('.hero');
  function updateNavOpaque(){
    if (!nav || !hero) return;
    const trigger = Math.max(60, hero.offsetHeight - nav.offsetHeight - 24);
    if (window.scrollY > trigger) nav.classList.add('opaque'); else nav.classList.remove('opaque');
  }
  updateNavOpaque();
  window.addEventListener('scroll', updateNavOpaque);
  window.addEventListener('resize', updateNavOpaque);
});

// Minimal ripple styles injected for demo
const _s = document.createElement('style');
_s.textContent = `
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,0.6);transform:scale(0);animation:ripple .6s linear;pointer-events:none}
@keyframes ripple{to{transform:scale(3);opacity:0}}
button,.card-back .btn-explore{position:relative;overflow:hidden}
`;
document.head.appendChild(_s);

console.log('Animations initialized');
