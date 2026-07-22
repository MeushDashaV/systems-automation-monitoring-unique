
const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

function syncHeader(){
  header?.classList.toggle('scrolled', window.scrollY > 16);
}
syncHeader();
window.addEventListener('scroll', syncHeader, {passive:true});

menu?.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
  nav?.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu?.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.querySelectorAll('[data-count]').forEach(el => {
  const target = Number(el.dataset.count || 0);
  const suffix = el.dataset.suffix || '';
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 1250;
      const animate = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-GB') + suffix;
        if (p < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      observer.disconnect();
    });
  }, {threshold:.5});
  observer.observe(el);
});

const consentKey = 'sam_unique_cookie_consent_v1';
const banner = document.querySelector('.cookie-banner');
const modal = document.querySelector('.cookie-modal');

function saveConsent(consent){
  localStorage.setItem(consentKey, JSON.stringify({...consent, savedAt:new Date().toISOString()}));
  banner?.classList.remove('show');
  modal?.classList.remove('open');
}

if (!localStorage.getItem(consentKey)) banner?.classList.add('show');

document.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
  saveConsent({necessary:true, analytics:true, preferences:true});
});
document.querySelector('[data-cookie-reject]')?.addEventListener('click', () => {
  saveConsent({necessary:true, analytics:false, preferences:false});
});
document.querySelector('[data-cookie-settings]')?.addEventListener('click', () => modal?.classList.add('open'));
document.querySelector('[data-cookie-close]')?.addEventListener('click', () => modal?.classList.remove('open'));
document.querySelector('[data-cookie-save]')?.addEventListener('click', () => {
  saveConsent({
    necessary:true,
    analytics:Boolean(document.querySelector('#analytics-cookies')?.checked),
    preferences:Boolean(document.querySelector('#preference-cookies')?.checked)
  });
});
document.querySelectorAll('[data-manage-cookies]').forEach(el => el.addEventListener('click', e => {
  e.preventDefault();
  modal?.classList.add('open');
}));
modal?.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('open');
});

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
