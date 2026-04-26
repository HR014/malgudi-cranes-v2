/* ═══════════════════════════════════════════════════════════
   MALGUDI CRANES — MAIN JS
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Sticky Header on Scroll ──────────────────────────────
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ── Mobile Nav Toggle ────────────────────────────────────
  const toggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
      toggle.classList.toggle('active', isOpen);
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.classList.remove('active');
      }
    });
  }

  // ── Mobile toggle animation ──────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    .mobile-toggle.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .mobile-toggle.active span:nth-child(2) { opacity: 0; transform: scaleX(0); }
    .mobile-toggle.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  `;
  document.head.appendChild(style);

  // ── Mobile dropdown accordions ───────────────────────────
  document.querySelectorAll('.has-dropdown .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.closest('.has-dropdown').classList.toggle('open');
      }
    });
  });

  // ── Scroll reveal ────────────────────────────────────────
  const revealTargets = document.querySelectorAll('.product-card, .why-card, .testimonial-card, .stat-card, .cert-card, .infra-card, .timeline-item, .quote-info-card');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.55s ease ${i % 4 * 0.1}s, transform 0.55s ease ${i % 4 * 0.1}s`;
      io.observe(el);
    });
  }

  // ── Animated counter for stat values ────────────────────
  const animateCounter = (el, target, suffix, duration = 1500) => {
    const isFloat = target.toString().includes('.');
    const numTarget = parseFloat(target);
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = isFloat ? (eased * numTarget).toFixed(1) : Math.floor(eased * numTarget);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const statValues = document.querySelectorAll('.stat-value');
  if (statValues.length && 'IntersectionObserver' in window) {
    const statIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const raw = entry.target.dataset.value || entry.target.textContent;
          const match = raw.match(/^([0-9.]+)(.*)$/);
          if (match) animateCounter(entry.target, match[1], match[2]);
          statIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statValues.forEach(el => {
      el.dataset.value = el.textContent;
      statIO.observe(el);
    });
  }

  // ── Contact Form ─────────────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('submit-btn');
      const btnText = btn.querySelector('.btn-text');
      const btnLoading = btn.querySelector('.btn-loading');

      btn.disabled = true;
      btnText.style.display = 'none';
      btnLoading.style.display = 'flex';

      const formData = Object.fromEntries(new FormData(contactForm));

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();

        if (data.success) {
          document.getElementById('form-success').style.display = 'flex';
          document.getElementById('form-error').style.display = 'none';
          contactForm.reset();
          contactForm.style.display = 'none';
        } else {
          const msgs = data.errors?.map(e => e.msg).join(', ') || data.message || 'An error occurred.';
          document.getElementById('error-message').textContent = msgs;
          document.getElementById('form-error').style.display = 'flex';
          document.getElementById('form-success').style.display = 'none';
        }
      } catch (err) {
        document.getElementById('error-message').textContent = 'Network error. Please try again.';
        document.getElementById('form-error').style.display = 'flex';
      } finally {
        btn.disabled = false;
        btnText.style.display = 'flex';
        btnLoading.style.display = 'none';
      }
    });
  }

  // ── Quote Form ───────────────────────────────────────────
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('quote-submit-btn');
      const btnText = btn.querySelector('.btn-text');
      const btnLoading = btn.querySelector('.btn-loading');

      btn.disabled = true;
      btnText.style.display = 'none';
      btnLoading.style.display = 'flex';

      const formData = Object.fromEntries(new FormData(quoteForm));

      try {
        const res = await fetch('/api/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();

        if (data.success) {
          const successEl = document.getElementById('quote-success');
          const msgEl = document.getElementById('quote-id-msg');
          if (msgEl && data.quoteId) {
            msgEl.textContent = `Quote ID: ${data.quoteId}. Our team will contact you within 2 business days.`;
          }
          successEl.style.display = 'flex';
          document.getElementById('quote-error').style.display = 'none';
          quoteForm.reset();
          quoteForm.style.display = 'none';
        } else {
          document.getElementById('quote-error').style.display = 'flex';
        }
      } catch (err) {
        document.getElementById('quote-error').style.display = 'flex';
      } finally {
        btn.disabled = false;
        btnText.style.display = 'flex';
        btnLoading.style.display = 'none';
      }
    });
  }

  // ── Smooth anchor links ──────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Pre-select product from URL param ───────────────────
  const urlParams = new URLSearchParams(window.location.search);
  const productParam = urlParams.get('product');
  if (productParam) {
    const sel = document.getElementById('q-product');
    if (sel) {
      Array.from(sel.options).forEach(opt => {
        if (opt.value.toLowerCase().includes(productParam.toLowerCase().replace(/-/g, ' '))) {
          opt.selected = true;
        }
      });
    }
  }

});
