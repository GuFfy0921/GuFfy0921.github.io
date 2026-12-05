// Martín Garrido — portafolio
// Dos cosas: revelar secciones al hacer scroll y marcar el enlace activo.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const targets = document.querySelectorAll(
  '.summary, .project, .stack-grid, .tl-item, .contact-inner, .hero-panel'
);

if (!reduce && 'IntersectionObserver' in window) {
  targets.forEach((el) => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  );

  targets.forEach((el) => io.observe(el));
}

// Enlace activo según la sección visible.
const links = [...document.querySelectorAll('.top nav a[href^="#"]')];
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if (sections.length && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = '#' + entry.target.id;
        links.forEach((a) => {
          const on = a.getAttribute('href') === id;
          a.style.color = on ? 'var(--ink)' : '';
          a.style.borderColor = on && a.classList.contains('nav-cta') ? 'var(--lime)' : '';
        });
      }
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => spy.observe(s));
}
