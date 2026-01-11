// Sanftes Fade-In bei Seitenladen, respektiert Reduced Motion
(function() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;
  document.addEventListener('DOMContentLoaded', function() {
    document.documentElement.classList.add('is-loaded');
    // Füge Fade-In Klasse zu relevanten Elementen hinzu
    const targets = document.querySelectorAll('.hero .container, .section .container, .footer .container');
    targets.forEach(el => el.classList.add('fade-in'));
  });
})();

// Animation-on-Scroll via IntersectionObserver (barrierearm)
(function () {
  const supportsIO = 'IntersectionObserver' in window;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!supportsIO || reduceMotion) {
    // Bei fehlendem Support oder reduzierter Bewegung: Elemente sofort sichtbar
    document.querySelectorAll('.aos').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  // Stagger-Effekt: Elemente in Reihenfolge beobachten
  const aosElements = Array.from(document.querySelectorAll('.aos'));
  aosElements.forEach((el, idx) => {
    // Hero-Typo besitzt eigene Delays via CSS; nicht überschreiben
    if (!el.matches('.title, .subtitle, .byline')) {
      el.style.transitionDelay = `${Math.min(idx * 80, 320)}ms`;
    }
    observer.observe(el);
  });
})();