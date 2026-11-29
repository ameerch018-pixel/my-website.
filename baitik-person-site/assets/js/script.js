/* ============================================================
   البتيك بيرسون — تفاعلات الموقع
   ============================================================ */
(function () {
  'use strict';

  /* ---------- mobile menu ---------- */
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- stats counter ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const formatNumber = (n) => n.toLocaleString('ar-EG');
  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => { el.textContent = formatNumber(Number(el.dataset.count)); });
  }

  /* ---------- back to top ---------- */
  const toTop = document.getElementById('toTop');
  if (toTop) {
    const onScroll = () => toTop.classList.toggle('show', window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- helpers ---------- */
  const setNote = (el, message, isError = false) => {
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('error', isError);
  };
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

  /* ---------- newsletter ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const note = document.getElementById('newsletterNote');
      if (!isValidEmail(input.value)) {
        setNote(note, 'يرجى إدخال بريد إلكتروني صحيح.', true);
        input.focus();
        return;
      }
      setNote(note, 'تم اشتراكك بنجاح! سنرسل لك أحدث المقالات قريباً ✦');
      newsletterForm.reset();
    });
  }

  /* ---------- contact form ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const note = document.getElementById('contactNote');
      const fields = ['name', 'email', 'subject', 'message'].map((id) => document.getElementById(id));
      fields.forEach((field) => field.classList.remove('invalid'));

      let firstInvalid = null;
      fields.forEach((field) => {
        const value = field.value.trim();
        const invalid = !value || (field.type === 'email' && !isValidEmail(value));
        if (invalid) {
          field.classList.add('invalid');
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (firstInvalid) {
        setNote(note, 'يرجى تعبئة الحقول المطلوبة بشكل صحيح.', true);
        firstInvalid.focus();
        return;
      }
      setNote(note, 'تم إرسال رسالتك بنجاح، سنرد عليك خلال ٢٤ ساعة ✦');
      contactForm.reset();
    });

    contactForm.querySelectorAll('input,textarea').forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('invalid'));
    });
  }
})();
