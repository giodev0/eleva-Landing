/* ═══════════════════════════════════════════════════
   ELEVA.CE — MAIN JAVASCRIPT
   Arquivo: js/main.js
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAVBAR SCROLL ── */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ── MOBILE MENU ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu  = document.querySelector('.close-menu');

  hamburger?.addEventListener('click', () => mobileMenu.classList.add('open'));
  closeMenu?.addEventListener('click', () => mobileMenu.classList.remove('open'));

  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  /* ── SCROLL ANIMATIONS ── */
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-up').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    observer.observe(el);
  });

  /* ── FORM SUBMISSION ── */
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', e => {
    e.preventDefault();

    const btn  = form.querySelector('.form-submit');
    const name = form.querySelector('#name').value.trim();
    const phone= form.querySelector('#phone').value.trim();

    if (!name || !phone) {
      showToast('Preencha nome e WhatsApp para continuar.', 'error');
      return;
    }

    /* Monta mensagem pro WhatsApp */
    const service  = form.querySelector('#service').value || 'Não informado';
    const business = form.querySelector('#business').value.trim() || 'Não informado';
    const msg = encodeURIComponent(
      `Olá! Vim pelo site da eleva.ce 🚀\n\n` +
      `Nome: ${name}\n` +
      `Negócio: ${business}\n` +
      `Serviço de interesse: ${service}\n\n` +
      `Gostaria de saber mais sobre os serviços!`
    );

    /* Substitua pelo número real */
    const PHONE = '5585900000000';
    const waUrl = `https://wa.me/${PHONE}?text=${msg}`;

    btn.textContent = '✓ Redirecionando...';
    btn.disabled = true;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      btn.textContent = 'Solicitar proposta grátis →';
      btn.disabled = false;
      showToast('Abrindo WhatsApp... 🎉', 'success');
    }, 600);
  });

  /* ── TOAST ── */
  function showToast(msg, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    toast.style.cssText = `
      position: fixed; bottom: 100px; right: 28px; z-index: 9999;
      background: ${type === 'success' ? '#06D6A0' : '#e74c3c'};
      color: #fff; font-family: 'DM Sans', sans-serif;
      font-size: 14px; font-weight: 600;
      padding: 12px 22px; border-radius: 100px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.3);
      animation: slideInToast 0.35s ease forwards;
    `;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideInToast {
        from { transform: translateY(20px); opacity: 0; }
        to   { transform: translateY(0);    opacity: 1; }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  /* ── FAQ ACCORDION ── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-answer').hidden = true;
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ── PHONE MASK ── */
  const phoneInput = document.getElementById('phone');
  phoneInput?.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length <= 2)        v = v.replace(/(\d{0,2})/, '($1');
    else if (v.length <= 7)   v = v.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    else if (v.length <= 11)  v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    e.target.value = v;
  });

  /* ── ACTIVE NAV LINK (scroll spy) ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
    });
  });

});
