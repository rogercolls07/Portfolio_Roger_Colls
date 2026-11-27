// src/scripts/main.js

// Avisem al CSS que el JavaScript està actiu
document.documentElement.classList.add('js');

/* ---------- 1. Menú mòbil ---------- */
const botoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

if (botoMenu && menu) {
  botoMenu.addEventListener('click', () => {
    const obert = menu.classList.toggle('obert');
    botoMenu.setAttribute('aria-expanded', String(obert));
  });

  // Tanquem el menú en clicar un enllaç
  menu.querySelectorAll('a').forEach((enllac) => {
    enllac.addEventListener('click', () => {
      menu.classList.remove('obert');
      botoMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- 2. Enllaç actiu segons l'scroll ---------- */
const seccions = document.querySelectorAll('section[id]');
const enllacosMenu = document.querySelectorAll('#menu a');

const observadorSeccions = new IntersectionObserver(
  (entrades) => {
    entrades.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enllacosMenu.forEach((enllac) => {
          enllac.classList.toggle(
            'actiu',
            enllac.getAttribute('href') === `#${entrada.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

seccions.forEach((seccio) => observadorSeccions.observe(seccio));

/* ---------- 3. Animació d'aparició ---------- */
const elementsReveal = document.querySelectorAll('[data-reveal]');

const observadorReveal = new IntersectionObserver(
  (entrades, observador) => {
    entrades.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementsReveal.forEach((element) => observadorReveal.observe(element));