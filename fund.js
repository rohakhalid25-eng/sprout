(() => {
  const { ART, FUNDS, RISK_WORDS, STAY_LABELS, dial, pips } = window.SPROUT;
  const DATA = window.FUND_DATA || { asOf: '', funds: [] };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  /* ---------- Which fund type? ---------- */
  const typeId = new URLSearchParams(location.search).get('type');
  const T = FUNDS.find((f) => f.id === typeId);
  if (!T) {
    $('#page').innerHTML = `<section class="lost"><h1>Hmm, we couldn’t find that fund type.</h1>
      <p class="lede" style="margin:0 auto">Pick one from the Explore page instead.</p>
      <a class="go" href="explore.html">Go to Explore</a></section>`;
    return;
  }
  document.title = `${T.name} in Pakistan · Sprout`;
  $('#crumbName').textContent = T.name;
  document.body.style.setProperty('--tint', T.tint);

  const allCats = T.groups.flatMap((g) => g.cats);
  const pool = DATA.funds.filter((f) => allCats.includes(f.c));
  const halalCount = pool.filter((f) => f.sh).length;

  /* ---------- Hero ---------- */
  $('#hero').innerHTML = `
    <div class="fd-copy">
      <p class="eyebrow">Step 2 · Compare real funds</p>
      <h1>${T.emoji} ${esc(T.name)}</h1>
      <p class="fd-want">${esc(T.want)}.</p>
      <p class="lede">${esc(T.how)} <b>Great for:</b> ${esc(T.suits)}</p>
      ${T.intro ? `<p class="fd-intro">${T.intro}</p>` : ''}
      <div class="fd-stats">
        <div class="fd-stat">${dial(T.risk)}<div><small>Bumpiness</small><b>${RISK_WORDS[T.risk]}</b></div></div>
        <div class="fd-stat meter-stay"><div><small>Stay for</small><div class="pips">${pips(T.stay)}</div></div></div>
        <div class="fd-stat"><span class="big" data-count="${pool.length}">0</span><div><small>Funds in</small><b>Pakistan</b></div></div>
      </div>
    </div>
    <div class="fd-art" aria-hidden="true">
      <span class="sticker">📍 ${pool.length} real funds in Pakistan</span>
      <svg viewBox="0 0 160 120">${ART[T.art]}</svg>
      ${halalCount ? `<span class="sticker s2">🌙 ${halalCount} Shariah-compliant</span>` : ''}
    </div>`;
  requestAnimationFrame(() => setTimeout(() => $('#hero').classList.add('in'), 120));
  // count-up
  const big = $('#hero .big');
  const target = +big.dataset.count; const t0 = performance.now();
  const tick = (t) => { const k = Math.min(1, (t - t0) / 900); big.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);

  /* ---------- How it works ---------- */
  $('#steps').innerHTML = T.steps.map(([ico, h, p], i) => `
    <li class="step" style="--i:${i}"><span class="step-n">${i + 1}</span><div class="step-ico">${ico}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('');
  $('#know').innerHTML = T.know.map((k) => `<p class="know-item">${esc(k)}</p>`).join('');

  /* ---------- State ---------- */
  const PERIODS = [['m1', '1M', '1 month'], ['m3', '3M', '3 months'], ['m6', '6M', '6 months'], ['y1', '1Y', '1 year'], ['y3', '3Y', '3 years']];
  const PERIOD_AGO = { m1: 'a month ago', m3: '3 months ago', m6: '6 months ago', y1: 'a year ago', y3: '3 years ago' };
  const DAYS = { m1: 30, m3: 90, m6: 180, y1: 365 };
  const state = { group: 0, period: 'y1', halal: false, amount: 100000, showAll: false, sort: 'ret', q: '', picked: [] };

  const inGroup = () => pool.filter((f) => T.groups[state.group].cats.includes(f.c) && (!state.halal || f.sh));
  const val = (f, p = state.period) => (f.p && typeof f.p[p] === 'number' ? f.p[p] : null);
  /* Growth over the period as a fraction. Money market & income funds publish yearly (annualized) rates,
     so we turn them into what you'd actually have after that period. */
  const growth = (f, p = state.period) => {
    const r = val(f, p); if (r == null) return null;
    if (!f.ann) return r / 100;
    if (p === 'y3') return Math.pow(1 + r / 100, 3) - 1;
    return (r / 100) * DAYS[p] / 365;
  };
  const pkr = (n) => 'PKR ' + Math.round(n).toLocaleString('en-PK');
  const pct = (n, dp = 1) => (n > 0 ? '+' : '') + n.toFixed(dp) + '%';
  const size = (mn) => (mn == null ? '—' : mn >= 1000 ? `PKR ${(mn / 1000).toFixed(mn >= 10000 ? 0 : 1)} bn` : `PKR ${Math.round(mn)} mn`);
  const catLabel = (c) => c.replace(/^VPS-/, '').replace('Shariah Compliant ', '').replace('Commodities / Gold', 'Gold').replace('Commodities', 'Gold');

  /* AMC colour + monogram */
  const AMC_COLORS = ['#2F6B4F', '#C9502F', '#3D6FB6', '#8A5CC2', '#B7791F', '#1E7A78', '#A23B72', '#4F6D1E', '#5B5F97', '#9C4221', '#2C7A7B', '#6B46C1'];
  const amcColor = (a) => { let h = 0; for (const ch of a) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return AMC_COLORS[h % AMC_COLORS.length]; };
  const mono = (a) => (a.length <= 4 ? a : a.split(/[\s-]+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 3)).toUpperCase();

  /* ---------- Tabs ---------- */
  const tabs = $('#tabs');
  if (T.groups.length > 1) {
    tabs.innerHTML = T.groups.map((g, i) => {
      const n = pool.filter((f) => g.cats.includes(f.c)).length;
      return `<button class="tab" role="tab" aria-selected="${i === 0}" data-i="${i}" ${n ? '' : 'disabled'}>${g.label}<small>${n}</small></button>`;
    }).join('');
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('.tab'); if (!b) return;
      state.group = +b.dataset.i; state.showAll = false;
      tabs.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', t === b));
      renderAll();
    });
  }

  /* ---------- Period + halal ---------- */
  const seg = $('#period');
  seg.innerHTML = PERIODS.map(([k, s, l]) => `<button type="button" role="radio" data-p="${k}" aria-label="${l}" title="${l}" aria-checked="${k === state.period}">${s}</button>`).join('');
  seg.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    state.period = b.dataset.p; renderAll();
  });
  const halalBox = $('#halalOnly');
  if (!halalCount || halalCount === pool.length) halalBox.closest('.toggle').hidden = true;
  halalBox.addEventListener('change', () => { state.halal = halalBox.checked; state.showAll = false; renderAll(); });

  /* ---------- Amount ---------- */
  const amt = $('#amount');
  const fitAmt = () => { const v = amt.value; amt.style.width = Math.max(2, v.replace(/,/g, '').length + (v.split(',').length - 1) * 0.35 + 0.15) + 'ch'; };
  amt.addEventListener('input', () => {
    const n = parseInt(amt.value.replace(/\D/g, ''), 10) || 0;
    state.amount = Math.min(n, 999999999);
    amt.value = state.amount ? state.amount.toLocaleString('en-PK') : '';
    fitAmt();
    renderRace();
  });
  fitAmt();

  /* ---------- Race ---------- */
  const raceEl = $('#race'); const moreBtn = $('#raceMore');
  function renderRace() {
    const list = inGroup();
    const rows = list.map((f) => ({ f, g: growth(f) }))
      .sort((a, b) => (b.g ?? -Infinity) - (a.g ?? -Infinity));
    const withData = rows.filter((r) => r.g != null);
    const lo = Math.min(0, ...withData.map((r) => r.g)); const hi = Math.max(0, ...withData.map((r) => r.g));
    // % of the track for bars; on desktop the rest is room for the labels (on phones labels sit above the bars)
    const span = (hi - lo) || 1; const USE = matchMedia('(max-width: 640px)').matches ? 97 : 70;
    const zero = (-lo / span) * USE;
    const shown = state.showAll ? rows : rows.slice(0, 10);
    $('#raceWhen').textContent = PERIOD_AGO[state.period];
    const anyAnn = list.some((f) => f.ann);
    $('#raceSub').textContent = list.length
      ? `…here’s roughly what you’d have today in each fund${anyAnn ? '. Funds that report a yearly rate have been converted to this time period' : ''}. Returns are after the fund’s fees.`
      : 'No funds match these settings.';
    raceEl.innerHTML = shown.map(({ f, g }, i) => {
      if (g == null) {
        return `<li class="lane"><span class="lane-rank">–</span><div class="lane-name"><b title="${esc(f.n)}">${esc(f.n)}</b><small>${esc(f.a)}</small></div>
          <div class="lane-track"><span class="lane-na">Too new to have a ${PERIODS.find((p) => p[0] === state.period)[2]} record</span></div></li>`;
      }
      const medal = g > 0 && i < 3 ? ['🥇', '🥈', '🥉'][i] : '';
      const w = (Math.abs(g) / span) * USE;
      const left = g >= 0 ? zero : zero - w;
      return `<li class="lane ${g < 0 ? 'neg' : ''} ${medal ? 'top' : ''}" style="--i:${i}; --zero:${zero}%">
        <span class="lane-rank ${medal ? 'medal' : ''}">${medal || i + 1}</span>
        <div class="lane-name"><b title="${esc(f.n)}">${esc(f.n)}</b><small>${esc(f.a)}${f.sh && !state.halal && halalCount !== pool.length ? ' · 🌙' : ''}</small></div>
        <div class="lane-track"><span class="lane-zero"></span>
          <span class="lane-bar" data-left="${left}" data-w="${w}"></span>
          <span class="lane-val" style="left:${(g >= 0 ? zero + w : zero)}%"><b>${pkr(state.amount * (1 + g))}</b><em>${pct(g * 100)}</em></span>
        </div></li>`;
    }).join('');
    // animate bars from zero
    requestAnimationFrame(() => requestAnimationFrame(() => raceEl.querySelectorAll('.lane-bar').forEach((b) => {
      b.style.left = b.dataset.left + '%'; b.style.width = b.dataset.w + '%';
    })));
    moreBtn.hidden = rows.length <= 10;
    moreBtn.textContent = state.showAll ? 'Show top 10 only' : `Show all ${rows.length} funds`;
  }
  moreBtn.addEventListener('click', () => { state.showAll = !state.showAll; renderRace(); if (!state.showAll) raceEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });

  /* ---------- Cards ---------- */
  const cardsEl = $('#cards');
  const SORTS = {
    ret: (a, b) => (val(b) ?? -1e9) - (val(a) ?? -1e9),
    fee: (a, b) => (a.ter ?? 1e9) - (b.ter ?? 1e9),
    size: (a, b) => (b.sz ?? -1) - (a.sz ?? -1),
    age: (a, b) => (a.inc ?? 9999) - (b.inc ?? 9999),
    name: (a, b) => a.n.localeCompare(b.n),
  };
  const coins = (ter) => { if (ter == null) return ''; const n = ter < 0.75 ? 1 : ter < 1.5 ? 2 : ter < 2.5 ? 3 : ter < 3.5 ? 4 : 5;
    return `<span class="coins" aria-hidden="true">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= n ? '' : 'off'}"></i>`).join('')}</span>`; };
  function spark(f) {
    const vals = PERIODS.map(([k]) => val(f, k));
    const m = Math.max(...vals.filter((v) => v != null).map(Math.abs), 0.01);
    return `<div class="spark" aria-hidden="true">${PERIODS.map(([k, s], i) => {
      const v = vals[i];
      if (v == null) return `<span class="na"><i>${s}</i></span>`;
      return `<span class="${v < 0 ? 'neg' : ''} ${k === state.period ? 'cur' : ''}" style="--h:${Math.max(8, (Math.abs(v) / m) * 100)}%"><i>${s}</i></span>`;
    }).join('')}</div>`;
  }
  function card(f, i) {
    const v = val(f); const p = PERIODS.find((x) => x[0] === state.period);
    const since = f.inc ? `${f.inc} <span class="hint">(${new Date().getFullYear() - f.inc} yrs)</span>` : '—';
    const fe = f.fel == null ? '—' : f.fel === 0 ? 'None 🎉' : `${f.fel}%`;
    const picked = state.picked.includes(f.id);
    const link = f.u
      ? `<a class="go ${f.k === 'family' ? 'family' : ''}" href="${esc(f.u)}" target="_blank" rel="noopener">${f.k === 'family' ? 'Company page' : 'Official page'} ${ARROW}</a>`
      : `<a class="go" href="https://www.mufap.com.pk/FundProfile/FundDetail?FundID=${f.id}" target="_blank" rel="noopener">Fund details ${ARROW}</a>`;
    const note = f.k === 'family' ? `<p class="go-note">This fund has no page of its own, so this opens ${esc(f.a)}’s fund list.</p>`
      : !f.u ? `<p class="go-note">We couldn’t find an official page for this fund, so this opens its MUFAP profile.</p>` : '';
    return `
      <article class="card ${picked ? 'picked' : ''}" style="--i:${i}; --amc:${amcColor(f.a)}" data-id="${f.id}">
        <div class="card-top">
          <span class="mono" aria-hidden="true">${esc(mono(f.a))}</span>
          <span class="card-co">${esc(f.a)}${T.groups.length > 1 || allCats.length > 2 ? `<br><span style="font-weight:500">${esc(catLabel(f.c))}</span>` : ''}</span>
          <span class="badges">${f.sh ? '<span class="badge halal" title="Shariah-compliant">🌙 Halal</span>' : ''}${f.r ? `<span class="badge" title="Risk level the fund company states">Risk: ${esc(f.r)}</span>` : ''}</span>
        </div>
        <div class="card-body">
          <h3>${esc(f.n)}</h3>
          <div class="ret">
            <div class="ret-big ${v != null && v < 0 ? 'neg' : ''}">${v == null ? '—' : pct(v)}<small>${p[2]}${v != null ? (f.ann && state.period !== 'y3' ? ' · yearly rate' : f.ann ? ' · per year' : ' · total') : ' · too new'}</small></div>
            ${spark(f)}
          </div>
          <div class="facts">
            <div class="fact"><small>Yearly fee</small><b>${f.ter == null ? '—' : f.ter.toFixed(2) + '%'}</b>${coins(f.ter)}</div>
            <div class="fact"><small>Entry fee</small><b>${fe}</b></div>
            <div class="fact"><small>Fund size</small><b>${size(f.sz)}</b></div>
            <div class="fact"><small>Running since</small><b>${since}</b></div>
          </div>
          <div class="card-actions">
            ${link}
            ${f.u ? `<a class="mufap" href="https://www.mufap.com.pk/FundProfile/FundDetail?FundID=${f.id}" target="_blank" rel="noopener">MUFAP profile</a>` : ''}
            <button class="add" type="button" aria-pressed="${picked}" data-id="${f.id}">${picked ? '✓ Added' : '＋ Compare'}</button>
            ${note}
          </div>
        </div>
      </article>`;
  }
  function renderCards() {
    const q = state.q.trim().toLowerCase();
    const list = inGroup().filter((f) => !q || (f.n + ' ' + f.a).toLowerCase().includes(q)).sort(SORTS[state.sort]);
    $('#meetCount').textContent = `${inGroup().length} fund${inGroup().length === 1 ? '' : 's'}`;
    cardsEl.innerHTML = list.map(card).join('');
    $('#noMatch').hidden = list.length > 0;
  }
  $('#search').addEventListener('input', (e) => { state.q = e.target.value; renderCards(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; renderCards(); });
  cardsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.add'); if (!b) return;
    togglePick(+b.dataset.id);
  });

  /* ---------- Compare ---------- */
  const byId = new Map(pool.map((f) => [f.id, f]));
  const toast = $('.toast'); let tt;
  const say = (m) => { toast.textContent = m; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2600); };
  function togglePick(id) {
    const i = state.picked.indexOf(id);
    if (i >= 0) state.picked.splice(i, 1);
    else if (state.picked.length >= 4) { say('You can compare up to 4 funds at a time.'); return; }
    else state.picked.push(id);
    const c = cardsEl.querySelector(`.card[data-id="${id}"]`);
    if (c) { const on = state.picked.includes(id); c.classList.toggle('picked', on); const b = c.querySelector('.add'); b.setAttribute('aria-pressed', on); b.textContent = on ? '✓ Added' : '＋ Compare'; }
    renderCompare();
  }
  function renderCompare() {
    const picks = state.picked.map((id) => byId.get(id));
    const tray = $('#tray');
    tray.classList.toggle('show', picks.length > 0);
    $('#trayN').textContent = picks.length;
    $('#trayChips').innerHTML = picks.map((f) => `<span class="tray-chip"><span>${esc(f.n)}</span><button type="button" data-id="${f.id}" aria-label="Remove ${esc(f.n)}">×</button></span>`).join('');
    const cmp = $('#cmp');
    cmp.hidden = picks.length === 0;
    if (!picks.length) return;
    const p = PERIODS.find((x) => x[0] === state.period);
    const rows = [
      ['Company', (f) => esc(f.a)],
      ['Kind', (f) => esc(catLabel(f.c))],
      ['Shariah', (f) => (f.sh ? '🌙 Yes' : 'No')],
      ...(['y1', 'y3'].includes(state.period) ? [] : [[`Return · ${p[2]}`, (f) => (val(f) == null ? '—' : pct(val(f))), (f) => val(f), 'max']]),
      ['Return · 1 year', (f) => (val(f, 'y1') == null ? '—' : pct(val(f, 'y1'))), (f) => val(f, 'y1'), 'max'],
      ['Return · 3 years', (f) => (val(f, 'y3') == null ? '—' : pct(val(f, 'y3')) + (f.ann ? ' /yr' : '')), (f) => val(f, 'y3'), 'max'],
      ['Yearly fee', (f) => (f.ter == null ? '—' : f.ter.toFixed(2) + '%'), (f) => f.ter, 'min'],
      ['Entry fee', (f) => (f.fel == null ? '—' : f.fel + '%'), (f) => f.fel, 'min'],
      ['Exit fee', (f) => (f.bel == null ? '—' : f.bel + '%'), (f) => f.bel, 'min'],
      ['Fund size', (f) => size(f.sz), (f) => f.sz, 'max'],
      ['Running since', (f) => f.inc || '—', (f) => f.inc, 'min'],
      ['Rating', (f) => esc(f.rt || '—')],
      ['Risk (fund says)', (f) => esc(f.r || '—')],
      ['Website', (f) => `<a class="mufap" href="${esc(f.u || `https://www.mufap.com.pk/FundProfile/FundDetail?FundID=${f.id}`)}" target="_blank" rel="noopener">${f.u ? (f.k === 'family' ? 'Company page ↗' : 'Official page ↗') : 'MUFAP profile ↗'}</a>`],
    ];
    $('#cmpTable').innerHTML = `<thead><tr><th></th>${picks.map((f) => `<th>${esc(f.n)}</th>`).join('')}</tr></thead><tbody>${
      rows.map(([label, show, num, best]) => {
        let bestV = null;
        if (num && picks.length > 1) {
          const vs = picks.map(num).filter((v) => v != null);
          if (vs.length > 1 && new Set(vs).size > 1) bestV = best === 'max' ? Math.max(...vs) : Math.min(...vs);
        }
        return `<tr><th scope="row">${label}</th>${picks.map((f) => `<td class="${bestV != null && num(f) === bestV ? 'best' : ''}">${show(f)}</td>`).join('')}</tr>`;
      }).join('')}</tbody>`;
  }
  $('#trayChips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) togglePick(+b.dataset.id); });
  $('#cmpClear').addEventListener('click', () => { [...state.picked].forEach(togglePick); });
  $('#trayGo').addEventListener('click', (e) => {
    e.preventDefault();
    const top = $('#cmp').getBoundingClientRect().top + window.scrollY - 150; // clear the sticky controls
    window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* ---------- Render ---------- */
  function renderAll() {
    const list = inGroup();
    seg.querySelectorAll('button').forEach((b) => {
      const has = list.some((f) => val(f, b.dataset.p) != null);
      b.disabled = !has;
      b.setAttribute('aria-checked', b.dataset.p === state.period);
    });
    renderRace(); renderCards(); renderCompare();
  }
  renderAll();

  $('#source').innerHTML = `📊 Numbers come from <a href="https://www.mufap.com.pk/Industry/IndustryStatDaily?tab=1" target="_blank" rel="noopener">MUFAP</a> (Mutual Funds Association of Pakistan), as of <b>${esc(DATA.asOf)}</b>.
    Returns are after fees. Money market and income funds report a yearly rate; other funds report total growth. Fund-of-funds, fixed-term and capital-protected plans aren’t shown.
    Prices change every day, so check the fund’s own page before investing.`;

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
