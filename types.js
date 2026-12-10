/* Shared fund-type content + drawings, used by explore.js and fund.js */
window.SPROUT = (() => {
  const INK = '#1F2A24';
  const GOLD = '#F4B942';
  const coin = (cx, cy, r = 10, cls = '') =>
    `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="#C4861A" stroke-width="1.6"/></g>`;

  /* ---------- Hand-drawn illustrations, one per fund type ---------- */
  const ART = {
    money: `
      <rect x="44" y="22" width="74" height="72" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <rect x="52" y="30" width="58" height="56" rx="8" fill="#DCEBFA" stroke="${INK}" stroke-width="2" stroke-opacity=".3"/>
      <circle cx="81" cy="58" r="17" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <g class="a-spin" style="transform-origin:81px 58px"><path d="M81 44v6M81 66v6M67 58h6M89 58h6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
      <circle cx="81" cy="58" r="4" fill="${INK}"/>
      <rect x="52" y="94" width="12" height="7" rx="2" fill="${INK}"/><rect x="98" y="94" width="12" height="7" rx="2" fill="${INK}"/>
      ${coin(132, 88, 10, 'a-hop')}${coin(26, 92, 8, 'a-hop d2')}`,
    debt: `
      <g class="a-tilt" style="transform-origin:70px 60px">
        <rect x="30" y="20" width="70" height="84" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/>
        <text x="65" y="44" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="16" fill="#1E4D38">I.O.U.</text>
        <path d="M42 58h46M42 70h46M42 82h30" stroke="${INK}" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
      </g>
      <path class="a-dash" d="M104 40 C 140 40, 146 80, 112 92" fill="none" stroke="#2F6B4F" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round"/>
      <path d="M118 84 l-8 9 11 3" fill="none" stroke="#2F6B4F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${coin(126, 34, 11, 'a-hop')}
      <text x="126" y="38" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="700" font-size="11" fill="${INK}">%</text>`,
    hybrid: `
      <path d="M80 26 V98" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M58 100 H102" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <g class="a-scale" style="transform-origin:80px 32px">
        <path d="M34 32 H126" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M34 32 L20 62 H48Z M126 32 L112 62 H140Z" fill="none" stroke="${INK}" stroke-width="2" stroke-opacity=".5"/>
        <path d="M16 62 H52 Q 50 74 34 74 Q 18 74 16 62Z" fill="#CFE8D5" stroke="${INK}" stroke-width="3"/>
        <path d="M108 62 H144 Q 142 74 126 74 Q 110 74 108 62Z" fill="#FFE1D2" stroke="${INK}" stroke-width="3"/>
        ${coin(34, 52, 8)}
        <path d="M118 58 l8 -14 8 14z" fill="#E8684A" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      </g>
      <circle cx="80" cy="26" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`,
    index: `
      <path d="M30 56 H130 L118 102 H42Z" fill="#E6DDF7" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 56 C 40 22, 120 22, 120 56" fill="none" stroke="${INK}" stroke-width="3"/>
      <path d="M50 66 L56 96 M80 66 V96 M110 66 L104 96" stroke="${INK}" stroke-opacity=".25" stroke-width="3"/>
      <g class="a-pop">
        <circle cx="52" cy="50" r="9" fill="#5FAE7A" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="70" cy="44" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="88" cy="48" r="9" fill="#F2896B" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="106" cy="44" r="9" fill="#7FB3E8" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="62" cy="34" r="7" fill="#B59BE0" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="96" cy="32" r="7" fill="#86C79A" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="80" cy="26" r="7" fill="#F4B942" stroke="${INK}" stroke-width="2.5"/>
      </g>`,
    equity: `
      <path d="M24 102 H138" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <g class="a-bars">
        <rect x="34" y="78" width="18" height="24" rx="3" fill="#FFE1D2" stroke="${INK}" stroke-width="3"/>
        <rect x="60" y="62" width="18" height="40" rx="3" fill="#F7B79F" stroke="${INK}" stroke-width="3"/>
        <rect x="86" y="46" width="18" height="56" rx="3" fill="#F2896B" stroke="${INK}" stroke-width="3"/>
        <rect x="112" y="28" width="18" height="74" rx="3" fill="#E8684A" stroke="${INK}" stroke-width="3"/>
      </g>
      <path class="a-line" d="M30 70 L58 56 L72 62 L96 36 L124 16" fill="none" stroke="#2F6B4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M112 14 L126 14 L126 28" fill="none" stroke="#2F6B4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    gold: `
      <path d="M22 104 H138" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <g class="a-pop">
        <path d="M30 104 L38 82 H74 L82 104Z" fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M80 104 L88 82 H124 L132 104Z" fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M55 82 L63 60 H99 L107 82Z" fill="#F7CD6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M44 88 H66 M94 88 H116 M69 66 H91" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g class="a-spin" style="transform-origin:118px 38px">
        <path d="M118 22 L122 34 L134 38 L122 42 L118 54 L114 42 L102 38 L114 34Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      </g>
      <path class="a-hop d2" d="M50 40 L52 46 L58 48 L52 50 L50 56 L48 50 L42 48 L48 46Z" fill="${GOLD}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    tax: `
      <path d="M44 16 H116 V104 l-9 -6 -9 6 -9 -6 -9 6 -9 -6 -9 6 -9 -6 -9 6Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <text x="80" y="38" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="14" fill="${INK}">TAX</text>
      <path d="M56 52h48M56 64h48M56 76h28" stroke="${INK}" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 86 H116" stroke="#E8684A" stroke-width="2.5" stroke-dasharray="6 5"/>
      <g class="a-snip" style="transform-origin:128px 86px">
        <circle cx="140" cy="78" r="7" fill="none" stroke="${INK}" stroke-width="3"/>
        <circle cx="140" cy="96" r="7" fill="none" stroke="${INK}" stroke-width="3"/>
        <path d="M134 82 L112 92 M134 92 L112 82" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>`,
    halal: `
      <g class="a-spin-slow" style="transform-origin:80px 60px">
        <rect x="46" y="26" width="68" height="68" rx="6" fill="#D5EFE9" stroke="${INK}" stroke-width="3"/>
        <rect x="46" y="26" width="68" height="68" rx="6" fill="#D5EFE9" stroke="${INK}" stroke-width="3" transform="rotate(45 80 60)"/>
      </g>
      <circle cx="80" cy="60" r="22" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <path d="M86 48 a14 14 0 1 0 0 24 a11 11 0 1 1 0 -24z" fill="#2F6B4F"/>
      ${coin(132, 96, 9, 'a-hop')}${coin(28, 96, 7, 'a-hop d2')}`,
  };

  /* ---------- Fund types (plain-English content) ----------
     groups: which MUFAP categories feed the comparison page.
     More than one group = tabs on the page. */
  const FUNDS = [
    { id: 'money-market', art: 'money', tint: 'var(--sky)', name: 'Money Market Funds', emoji: '🛟',
      want: 'If you want to keep cash safe and grab it any time',
      how: 'Lends money for very short periods to banks and governments. Think of it as a smarter parking spot for cash.',
      suits: 'Emergency savings, or money you’ll need in the next few months.',
      risk: 1, stay: [0, 0], goals: ['safe'], roadX: 60,
      steps: [
        ['💵', 'You put money in', 'Even a small amount. You get “units” of the fund, like slices of a big cake.'],
        ['🏦', 'It’s lent out for days, not years', 'The fund lends to the government (T-bills) and big banks for very short periods.'],
        ['📈', 'Profit trickles in daily', 'Your units grow a little bit every day. Take money out any working day, usually within 1–2 days.'],
      ],
      know: [
        'Returns go up and down with the State Bank’s interest rate. When rates fall, these returns fall too.',
        'The funds all buy similar things, so their returns are close. Fees often decide the winner.',
        'A good home for your emergency fund, instead of a 0% current account.',
      ],
      groups: [{ label: 'All', cats: ['Money Market', 'Shariah Compliant Money Market'] }] },
    { id: 'debt', art: 'debt', tint: 'var(--mint)', name: 'Income / Debt Funds', emoji: '🛡️',
      want: 'If you want steadier returns than a savings account, without big swings',
      how: 'Lends your money to governments and companies, who pay it back with interest.',
      suits: 'Goals 1–3 years away, like a car, a wedding or school fees.',
      risk: 2, stay: [1, 1], goals: ['safe', 'steady'], roadX: 250,
      steps: [
        ['💵', 'You put money in', 'Your money joins everyone else’s in one big pot.'],
        ['📜', 'The pot lends it for longer', 'It buys government bonds and company “IOUs” that pay a fixed profit, for months or years.'],
        ['🌱', 'You earn the profit', 'Interest builds up in the fund’s price. Prices can wobble a little when interest rates change.'],
      ],
      know: [
        'Slightly more ups and downs than money market funds, usually for a bit more return.',
        'When interest rates drop, these funds can do well for a while (older bonds become more valuable).',
        '“Government securities” funds lend only to the government, so they’re the safest of this group.',
      ],
      groups: [{ label: 'All', cats: ['Income', 'Shariah Compliant Income'] }] },
    { id: 'hybrid', art: 'hybrid', tint: '#FBE7B5', name: 'Balanced / Hybrid Funds', emoji: '⚖️',
      want: 'If you want growth, but big drops make you nervous',
      how: 'Mixes company shares (for growth) with safer lending (for calm), all in one fund.',
      suits: 'First-time investors with goals 3–5 years away.',
      risk: 3, stay: [2, 2], goals: ['steady', 'grow'], roadX: 470,
      steps: [
        ['💵', 'You put money in', 'One fund, one decision. No need to split it yourself.'],
        ['⚖️', 'The manager splits it', 'Part goes into company shares, part into safer bonds and cash. “Asset allocation” funds change the mix as markets move.'],
        ['🎢', 'Smaller bumps, steady growth', 'When shares fall, the safer part cushions the drop. When shares rise, you get some of the gain.'],
      ],
      know: [
        'How bumpy it feels depends on the mix. Check how much is in shares before you invest.',
        'Good middle ground if you’re not sure between “safe” and “growth”.',
        'Look at 3-year results, not just the last few months.',
      ],
      groups: [{ label: 'All', cats: ['Balanced', 'Asset Allocation', 'Shariah Compliant Balanced', 'Shariah Compliant Asset Allocation'] }] },
    { id: 'index', art: 'index', tint: 'var(--lilac)', name: 'Index Funds', emoji: '🧺',
      want: 'If you want to own a bit of the whole market, at a low fee',
      how: 'Copies a ready-made list, like the country’s top 100 companies, instead of paying experts to pick.',
      suits: 'Patient, hands-off investors who like keeping costs low.',
      risk: 4, stay: [3, 4], goals: ['grow'], roadX: 680,
      steps: [
        ['📋', 'Start with a ready-made list', 'An index is a list of companies, like the KSE-30 (Pakistan’s 30 biggest) or KMI-30 (30 big Shariah-compliant ones).'],
        ['🧺', 'The fund buys the whole basket', 'No guessing which company will win. It simply owns all of them, in the same proportions.'],
        ['🔁', 'It moves with the market', 'When the market rises, so does your fund. When it falls, so does yours.'],
      ],
      know: [
        'ETFs (exchange-traded funds) are index funds you buy and sell on the stock exchange, through a broker app, like a share.',
        'Pakistan has only a handful of these, so the list below is short.',
        'Low fees are the main point. Compare the yearly fee carefully.',
      ],
      groups: [{ label: 'All', cats: ['Index Tracker', 'Exchange Traded Fund', 'Shariah Compliant Index Tracker', 'Shariah Compliant Exchange Traded Fund'] }] },
    { id: 'equity', art: 'equity', tint: 'var(--peach)', name: 'Equity / Stock Funds', emoji: '🚀',
      want: 'If you want your money to grow a lot over many years',
      how: 'Buys small pieces of many companies. It’s a bumpy ride, but has the most room to grow.',
      suits: 'Long goals like retirement, if you can sit calmly through the dips.',
      risk: 5, stay: [3, 4], goals: ['grow'], roadX: 850,
      steps: [
        ['💵', 'You put money in', 'You get units of a fund that owns shares of 20–50 companies listed on the Pakistan Stock Exchange.'],
        ['🔍', 'An expert picks companies', 'The fund manager chooses banks, cement, oil, tech and more, trying to beat the market.'],
        ['🎢', 'Big ups, big downs', 'Over a few months you can lose 10–20%. Over 5+ years, shares have historically grown the most.'],
      ],
      know: [
        'Only invest money you won’t need for at least 5 years.',
        'Compare 3-year results. One good or bad month tells you very little.',
        'Fees are higher here, so check the yearly fee and any entry fee (“front-end load”).',
      ],
      groups: [{ label: 'All', cats: ['Equity', 'Shariah Compliant Equity'] }] },
    { id: 'gold', art: 'gold', tint: '#FBE7B5', name: 'Gold Funds', emoji: '🪙',
      want: 'If you want protection when the rupee weakens and prices rise',
      how: 'Tracks the price of gold, so you own gold without buying jewellery or keeping it in a locker.',
      suits: 'A small slice of your savings, alongside other funds, to spread your risk.',
      risk: 4, stay: [2, 4], goals: ['protect', 'grow'], roadX: 960,
      steps: [
        ['💵', 'You put money in', 'From a few thousand rupees. No making charges, no locker, no purity worries.'],
        ['🪙', 'The fund holds gold', 'It holds gold, or gold contracts traded in Pakistan, following Shariah rules.'],
        ['🌍', 'Moves with world gold prices', 'Your fund rises when gold rises or when the rupee weakens against the dollar.'],
      ],
      know: [
        'Gold can fall too, sometimes for years. It’s a shield, not a money machine.',
        'Most people keep only a small part of their savings in gold.',
        'Pakistan has only a few gold funds, all Shariah-compliant.',
      ],
      groups: [{ label: 'All', cats: ['Shariah Compliant Commodities'] }] },
    { id: 'tax-saving', art: 'tax', tint: '#FFD9E2', name: 'Tax-Saving Funds', emoji: '🧾',
      want: 'If you want to invest and lower your tax bill at the same time',
      how: 'Your country gives you a tax break for investing in them. Most lock your money in for a few years.',
      suits: 'Salaried people who pay income tax. The rules depend on where you live.',
      risk: 0, stay: [2, 4], goals: ['tax', 'grow'],
      intro: 'In Pakistan, these are <b>Voluntary Pension Schemes (VPS)</b>. Each pension fund has a few “pots” inside it, and you choose how to split your money between them.',
      steps: [
        ['🧾', 'You put money into a pension fund', 'The government gives you an income-tax credit on what you put in, up to a limit set by tax law.'],
        ['🫙', 'You choose your pots', 'Safe pot (money market), Steady pot (debt), Growth pot (shares), and sometimes Gold. Younger people usually pick more Growth.'],
        ['🏖️', 'It grows until you retire', 'The money is meant for retirement. Taking it out early can mean paying back the tax you saved.'],
      ],
      know: [
        'Ask your fund company for the current tax-credit limit. It is set by Pakistan’s income-tax law and can change.',
        'Compare the pot you’ll actually use. A fund can have a great Growth pot and an average Safe pot.',
        'You can usually switch pension providers without losing your tax benefit.',
      ],
      groups: [
        { label: '🛟 Safe pot', cats: ['VPS-Money Market', 'VPS-Shariah Compliant Money Market'] },
        { label: '🛡️ Steady pot', cats: ['VPS-Debt', 'VPS-Shariah Compliant Debt'] },
        { label: '🚀 Growth pot', cats: ['VPS-Equity', 'VPS-Shariah Compliant Equity'] },
        { label: '🪙 Gold pot', cats: ['VPS-Commodities / Gold', 'VPS-Shariah Compliant Commodities / Gold'] },
      ] },
    { id: 'shariah', art: 'halal', tint: 'var(--teal)', name: 'Shariah-Compliant Funds', emoji: '🌙',
      want: 'If you want your money to follow Islamic finance principles',
      how: 'Avoids interest and businesses like alcohol or gambling. A scholar board checks every investment.',
      suits: 'Anyone who wants faith-aligned investing, in safe to adventurous versions.',
      risk: 0, stay: [0, 4], goals: ['values', 'safe', 'steady', 'grow'],
      intro: 'Every kind of fund has a Shariah-compliant version in Pakistan. Pick the kind first, then compare.',
      steps: [
        ['🌙', 'Same idea, halal rules', 'Instead of earning interest, the fund earns profit from Islamic instruments like Sukuk and Islamic bank deposits.'],
        ['🧑‍⚖️', 'A Shariah board checks it', 'Scholars approve what the fund can buy, and screen out companies with too much debt or banned businesses.'],
        ['🧹', 'Any impure income is given away', 'If a small amount of non-halal income slips in, it’s “purified” by giving it to charity.'],
      ],
      know: [
        'Returns are usually close to the regular (conventional) versions.',
        'Choose by goal first: cash-like, steady income, mixed, or stocks.',
        'Look for “Islamic”, “Shariah”, “Meezan”, “Al Ameen” or “Alhamra” in fund names.',
      ],
      groups: [
        { label: '🛟 Cash-like', cats: ['Shariah Compliant Money Market'] },
        { label: '🛡️ Income', cats: ['Shariah Compliant Income'] },
        { label: '⚖️ Mixed', cats: ['Shariah Compliant Asset Allocation', 'Shariah Compliant Balanced'] },
        { label: '🚀 Stocks', cats: ['Shariah Compliant Equity', 'Shariah Compliant Index Tracker', 'Shariah Compliant Exchange Traded Fund'] },
        { label: '🪙 Gold', cats: ['Shariah Compliant Commodities'] },
      ] },
  ];

  const RISK_WORDS = ['Depends on the type', 'Very calm', 'Calm', 'Medium', 'Lively', 'Rollercoaster'];
  const STAY_LABELS = ['< 1 yr', '1–3', '3–5', '5–10', '10+'];
  const SEG_COLORS = ['#5FAE7A', '#A3CC79', '#F4B942', '#F59E6B', '#E8684A'];

  /* ---------- Bumpiness dial ---------- */
  function arc(cx, cy, r, a0, a1) {
    const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }
  function dial(risk) {
    const gap = 0.05;
    let segs = '';
    for (let i = 0; i < 5; i++) {
      const a0 = Math.PI + (i * Math.PI) / 5 + gap;
      const a1 = Math.PI + ((i + 1) * Math.PI) / 5 - gap;
      const lit = risk === 0 || i < risk;
      segs += `<path d="${arc(50, 52, 36, a0, a1)}" stroke="${SEG_COLORS[i]}" stroke-width="12" fill="none" opacity="${risk === 0 ? 0.55 : lit ? 1 : 0.18}"/>`;
    }
    const target = risk === 0 ? 90 : (risk - 0.5) * 36;
    return `
      <svg class="dial ${risk === 0 ? 'dial-varies' : ''}" viewBox="0 0 100 60" aria-hidden="true">
        ${segs}
        <g class="dial-needle" style="--target:${target}deg">
          <path d="M50 52 L20 52" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        </g>
        <circle cx="50" cy="52" r="5" fill="${INK}"/>
      </svg>`;
  }

  function pips([from, to]) {
    return STAY_LABELS.map((label, i) =>
      `<span class="pip ${i >= from && i <= to ? 'on' : ''}"><i></i><small>${label}</small></span>`).join('');
  }

  return { ART, FUNDS, RISK_WORDS, STAY_LABELS, SEG_COLORS, dial, pips, INK, GOLD };
})();
