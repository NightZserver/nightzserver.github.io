// Lanterna da página inicial: revela a versão iluminada da cena.
{
  const hero = document.getElementById('hero');
  if (hero) {
    const luz = hero.querySelector('.luz');
    const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = .52, y = .46, ax = x, ay = y, mexeu = false, visivel = true, rodando = false;
    const pinta = () => { luz.style.setProperty('--x', x * 100 + '%'); luz.style.setProperty('--y', y * 100 + '%'); };
    const passo = t => {
      if (!mexeu) { ax = .52 + Math.sin(t / 2600) * .17; ay = .46 + Math.sin(t / 1700) * .04; }
      x += (ax - x) * .12; y += (ay - y) * .12; pinta();
      if (visivel) requestAnimationFrame(passo); else rodando = false;
    };
    const liga = () => { if (!rodando && !parado) { rodando = true; requestAnimationFrame(passo); } };
    hero.addEventListener('pointermove', e => {
      const b = luz.getBoundingClientRect();
      ax = (e.clientX - b.left) / b.width; ay = (e.clientY - b.top) / b.height; mexeu = true;
      if (parado) { x = ax; y = ay; pinta(); }
    });
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) liga(); }).observe(hero);
    pinta(); liga();
  }
}
