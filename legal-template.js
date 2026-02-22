/* legal-template.js — Glitched Box */

(function () {
  // ── Scroll spy para TOC ─────────────────────────────
  const headings = document.querySelectorAll('.legal-content h2[id], .legal-content h3[id]');
  const tocLinks = document.querySelectorAll('.legal-toc__link');

  if (headings.length && tocLinks.length) {
    const onScroll = () => {
      let current = '';
      headings.forEach(h => {
        if (window.scrollY >= h.offsetTop - 120) current = h.id;
      });
      tocLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    tocLinks.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (target) window.scrollTo({ top: target.offsetTop - 110, behavior: 'smooth' });
      });
    });
  }
})();
