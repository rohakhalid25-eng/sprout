(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Reveal on scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* Jargon bubbles: tap/click to flip. Hover flips on desktop too. */
  document.querySelectorAll('.jargon').forEach((btn) => {
    btn.addEventListener('click', () => btn.classList.toggle('flipped'));
    if (finePointer) {
      btn.addEventListener('mouseenter', () => btn.classList.add('flipped'));
      btn.addEventListener('mouseleave', () => btn.classList.remove('flipped'));
    }
  });

  /* Gentle parallax on the hero bubbles */
  const art = document.querySelector('.hero-art');
  if (art && finePointer && !reduceMotion) {
    const bubbles = art.querySelectorAll('.jargon');
    window.addEventListener('mousemove', (ev) => {
      const x = ev.clientX / window.innerWidth - 0.5;
      const y = ev.clientY / window.innerHeight - 0.5;
      bubbles.forEach((b) => {
        const d = Number(b.dataset.depth || 15);
        b.style.translate = `${-x * d}px ${-y * d}px`;
      });
    });
  }

  /* 3D tilt on the two choice cards */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('mousemove', (ev) => {
        const r = card.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width - 0.5;
        const py = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translate(-4px, -4px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* Pages not built yet: show a friendly note instead of a 404 */
  const toast = document.querySelector('.toast');
  let timer;
  document.querySelectorAll('[data-soon]').forEach((link) => {
    link.addEventListener('click', (ev) => {
      ev.preventDefault();
      toast.textContent = `🌱 "${link.dataset.soon}" is growing — this page is coming next!`;
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('show'), 2800);
    });
  });
})();
