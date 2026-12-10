(() => {
  const { ART, FUNDS, RISK_WORDS, STAY_LABELS, dial, pips } = window.SPROUT;

  /* ---------- Render cards ---------- */
  const grid = document.getElementById('fundGrid');
  grid.innerHTML = FUNDS.map((f, i) => `
    <a class="fund reveal" id="fund-${f.id}" href="fund.html?type=${f.id}"
       data-goals="${f.goals.join(' ')}" style="--tint:${f.tint}; --i:${i}">
      <div class="fund-top">
        <span class="fund-num">${String(i + 1).padStart(2, '0')}</span>
        <svg class="fund-art" viewBox="0 0 160 120" aria-hidden="true">${ART[f.art]}</svg>
      </div>
      <div class="fund-body">
        <p class="fund-name">${f.emoji} ${f.name}</p>
        <h3 class="fund-want">${f.want.replace(/^(If you want( to)?) /, '<span>$1</span> ')}</h3>
        <p class="fund-how">${f.how}</p>
        <div class="fund-meters">
          <div class="meter">
            ${dial(f.risk)}
            <div><small>Bumpiness</small><b>${RISK_WORDS[f.risk]}</b></div>
          </div>
          <div class="meter meter-stay">
            <small>Stay for</small>
            <div class="pips" aria-label="Recommended time: ${STAY_LABELS[f.stay[0]]} to ${STAY_LABELS[f.stay[1]]} years">${pips(f.stay)}</div>
          </div>
        </div>
        <p class="fund-suits"><b>Great for:</b> ${f.suits}</p>
        <span class="fund-cta">Compare these funds <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </div>
    </a>`).join('');

  /* ---------- Road stops ---------- */
  const roadPath = document.querySelector('.road-svg path');
  const stopsEl = document.getElementById('roadStops');
  const len = roadPath.getTotalLength();
  const yAt = (x) => { // sample the curve to find its height at x
    let best = roadPath.getPointAtLength(0);
    for (let l = 0; l <= len; l += 4) {
      const pt = roadPath.getPointAtLength(l);
      if (Math.abs(pt.x - x) < Math.abs(best.x - x)) best = pt;
    }
    return best.y;
  };
  FUNDS.filter((f) => f.roadX != null).forEach((f, i) => {
    const b = document.createElement('a');
    b.className = 'stop';
    b.href = `#fund-${f.id}`;
    b.dataset.target = `fund-${f.id}`;
    b.dataset.goals = f.goals.join(' ');
    b.style.left = `${f.roadX / 10}%`;
    b.style.top = `${(yAt(f.roadX) / 120) * 100}%`;
    b.style.setProperty('--d', `${i * 0.12}s`);
    b.innerHTML = `<span class="stop-dot">${f.emoji}</span><span class="stop-label">${f.name.split(' / ')[0].replace(' Funds', '')}</span>`;
    stopsEl.appendChild(b);
  });

  /* Hover sync between road stops and cards */
  const link = (stop, on) => document.getElementById(stop.dataset.target)?.classList.toggle('glow', on);
  stopsEl.querySelectorAll('.stop').forEach((s) => {
    s.addEventListener('mouseenter', () => link(s, true));
    s.addEventListener('mouseleave', () => link(s, false));
    s.addEventListener('click', (ev) => {
      ev.preventDefault();
      const card = document.getElementById(s.dataset.target);
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('flash');
      setTimeout(() => card.classList.remove('flash'), 1400);
    });
  });

  /* ---------- Goal filter ---------- */
  const chips = document.querySelectorAll('.chip');
  const emptyNote = document.getElementById('emptyNote');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const goal = chip.dataset.goal;
    chips.forEach((c) => { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', c === chip); });
    let shown = 0;
    document.querySelectorAll('.fund, .stop').forEach((el) => {
      const match = goal === 'all' || el.dataset.goals.split(' ').includes(goal);
      el.classList.toggle('dim', !match);
      if (match && el.classList.contains('fund')) shown++;
    });
    emptyNote.hidden = shown > 0;
    // bring matches to the front of the grid, keeping their original order
    const cards = [...grid.children];
    cards.sort((a, b) => a.classList.contains('dim') - b.classList.contains('dim') || a.style.getPropertyValue('--i') - b.style.getPropertyValue('--i'));
    cards.forEach((c) => grid.appendChild(c));
  }));

  /* ---------- Reveal on scroll (also spins the dials) ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* ---------- Pages not built yet ---------- */
  const toast = document.querySelector('.toast');
  let timer;
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-soon]');
    if (!el) return;
    ev.preventDefault();
    toast.textContent = `🌱 "${el.dataset.soon}" is growing, coming soon!`;
    if (el.dataset.soon === 'Start Learning') toast.textContent = '🌱 "Start Learning" is growing, coming soon!';
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2800);
  });
})();
