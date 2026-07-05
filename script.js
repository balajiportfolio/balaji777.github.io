/* ==========================================================================
   LESSLIE NEWBIGIN — PORTFOLIO (multi-page)
   Shared vanilla JS, loaded on every page. Each section below only runs
   if the relevant element exists on the current page, so this one file
   safely covers index.html, about.html, expertise.html, certificates.html,
   contact.html, and 404.html.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------ *
   * 1. THEME TOGGLE (defaults to OS preference, falls back to dark)
   * ------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');

  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    if(iconSun) iconSun.classList.toggle('hidden', theme === 'light');
    if(iconMoon) iconMoon.classList.toggle('hidden', theme !== 'light');
  }

  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');

  if(themeToggle){
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------ *
   * 2. NAVBAR: sticky shadow + auto-hide on scroll down
   * ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const backToTop = document.getElementById('back-to-top');
  let lastScroll = 0;

  if(navbar){
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      navbar.classList.toggle('nav-scrolled', y > 10);

      if(y > lastScroll && y > 140 && !(mobileMenu && mobileMenu.classList.contains('open'))){
        navbar.classList.add('nav-hidden');
      } else {
        navbar.classList.remove('nav-hidden');
      }
      lastScroll = y;

      if(backToTop) backToTop.classList.toggle('show', y > 600);
    });
  }

  if(mobileBtn && mobileMenu){
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
  }

  if(backToTop){
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ------------------------------------------------------------------ *
   * 3. SCROLL REVEAL
   * ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if(revealEls.length){
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------ *
   * 4. HERO MOUSE-TRACKING SPOTLIGHT (index.html only — signature interaction)
   * ------------------------------------------------------------------ */
  const hero = document.getElementById('hero');
  if(hero && window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${mx}%`);
      hero.style.setProperty('--my', `${my}%`);
    });
  }

  /* ------------------------------------------------------------------ *
   * 5. TESTIMONIAL CAROUSEL (index.html only)
   * ------------------------------------------------------------------ */
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  function scrollByCard(dir){
    if(!track) return;
    const card = track.querySelector('.testimonial-card');
    if(!card) return;
    const amount = card.getBoundingClientRect().width + 20;
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
  }
  if(prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
  if(nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));

  /* ------------------------------------------------------------------ *
   * 6. CONTACT FORM VALIDATION (contact.html only — client-side only)
   * ------------------------------------------------------------------ */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  function setValid(fieldEl, valid){
    fieldEl.classList.toggle('invalid', !valid);
  }

  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameField = form.querySelector('[data-field="name"]');
      const emailField = form.querySelector('[data-field="email"]');
      const briefField = form.querySelector('[data-field="brief"]');

      const nameOk = form.name.value.trim().length > 1;
      setValid(nameField, nameOk); if(!nameOk) valid = false;

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim());
      setValid(emailField, emailOk); if(!emailOk) valid = false;

      const briefOk = form.brief.value.trim().length > 8;
      setValid(briefField, briefOk); if(!briefOk) valid = false;

      if(!valid){
        if(status) status.classList.remove('show');
        return;
      }

      // No backend is connected in this template. Swap this block for a
      // fetch() call to Formspree, Netlify Forms, or your own API route.
      if(status) status.classList.add('show');
      form.reset();
    });
  }

  /* ------------------------------------------------------------------ *
   * 7. FOOTER YEAR
   * ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

});
