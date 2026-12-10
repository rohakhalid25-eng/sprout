(() => {
  const INK = '#1F2A24';
  const coin = (cx, cy, r = 10) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#F4B942" stroke="${INK}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="#C4861A" stroke-width="1.6"/>`;

  /* ---------- Pictures used inside lessons ---------- */
  const VIZ = {
    pot: () => {
      const people = [['You', '#F2896B'], ['Ayesha', '#7FB3E8'], ['Bilal', '#B59BE0'], ['Sana', '#5FAE7A'], ['Omar', '#F4B942']];
      return `<figure class="viz"><svg viewBox="0 0 520 270" role="img" aria-label="Five people put money into one pot, which a fund manager invests in shares, bonds and cash">
        ${people.map(([n, c], i) => {
          const x = 60 + i * 100;
          return `<g class="v-drop" style="--d:${i * 0.12}s">
            <circle cx="${x}" cy="34" r="20" fill="${c}" stroke="${INK}" stroke-width="2.5"/>
            <text x="${x}" y="40" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="16" fill="${INK}">${n[0]}</text>
            <text x="${x}" y="74" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="700" font-size="12" fill="#56635B">${n}</text>
            <path d="M${x} 82 Q ${x + (260 - x) * 0.4} 100 ${260 + (x - 260) * 0.25} 118" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 5" opacity=".45"/>
          </g>`;
        }).join('')}
        <path d="M190 120 H330 L316 182 Q260 196 204 182Z" fill="#CFE8D5" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="182" y="112" width="156" height="14" rx="7" fill="#fff" stroke="${INK}" stroke-width="3"/>
        <g class="v-bob">${coin(236, 112, 9)}${coin(262, 106, 10)}${coin(288, 112, 9)}</g>
        <text x="260" y="160" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="17" fill="#1E4D38">The fund</text>
        <path d="M260 192 V212" stroke="${INK}" stroke-width="2.5"/><path d="M110 212 H410" stroke="${INK}" stroke-width="2.5"/>
        ${[['📈 Shares', 110, '#FFE1D2'], ['📜 Bonds', 260, '#DCEBFA'], ['🏦 Cash', 410, '#FBE7B5']].map(([t, x, f]) =>
          `<path d="M${x} 212 V226" stroke="${INK}" stroke-width="2.5"/><rect x="${x - 58}" y="226" width="116" height="34" rx="17" fill="${f}" stroke="${INK}" stroke-width="2.5"/>
           <text x="${x}" y="248" text-anchor="middle" font-family="DM Sans,sans-serif" font-weight="700" font-size="14" fill="${INK}">${t}</text>`).join('')}
      </svg><figcaption>Everyone’s money goes into one pot. An expert invests the pot.</figcaption></figure>`;
    },
    nav: () => `<figure class="viz"><div class="nav-steps">
        <div class="nav-step"><span class="tag">Day 1</span><p>The pot is worth<br><b>PKR 1,000,000</b></p><p class="op">÷ 10,000 units</p><p class="res">NAV = <b>PKR 100</b></p></div>
        <div class="nav-arrow" aria-hidden="true">→</div>
        <div class="nav-step"><span class="tag">You invest</span><p>You put in<br><b>PKR 5,000</b></p><p class="op">÷ PKR 100</p><p class="res">You get <b>50 units</b></p></div>
        <div class="nav-arrow" aria-hidden="true">→</div>
        <div class="nav-step up"><span class="tag">A year later</span><p>Investments grew.<br>NAV is now <b>PKR 110</b></p><p class="op">50 units × 110</p><p class="res">Worth <b>PKR 5,500</b> 🎉</p></div>
      </div><figcaption>NAV is just the price of one slice. When it rises, your slices are worth more.</figcaption></figure>`,
    lines: () => `<figure class="viz"><svg viewBox="0 0 520 240" role="img" aria-label="A calm fund rises slowly and smoothly. A stock fund zigzags up and down but ends higher.">
        <path d="M40 20 V200 H500" fill="none" stroke="${INK}" stroke-width="2.5" opacity=".5"/>
        <text x="500" y="222" text-anchor="end" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#56635B">time →</text>
        <text x="34" y="16" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#56635B">value</text>
        <path class="v-draw" d="M40 170 C 140 160, 260 142, 490 118" fill="none" stroke="#5FAE7A" stroke-width="5" stroke-linecap="round"/>
        <path class="v-draw d2" d="M40 170 L70 140 L95 160 L125 110 L150 150 L175 130 L200 175 L230 120 L255 95 L280 135 L310 80 L335 110 L360 60 L385 100 L410 55 L440 85 L465 40 L490 52" fill="none" stroke="#E8684A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <g font-family="DM Sans,sans-serif" font-weight="700" font-size="13">
          <rect x="370" y="128" width="122" height="26" rx="13" fill="#CFE8D5" stroke="${INK}" stroke-width="2"/><text x="431" y="146" text-anchor="middle" fill="${INK}">🛟 Calm fund</text>
          <rect x="378" y="10" width="114" height="26" rx="13" fill="#FFE1D2" stroke="${INK}" stroke-width="2"/><text x="435" y="28" text-anchor="middle" fill="${INK}">🚀 Stock fund</text>
        </g>
        <path d="M200 175 l0 16" stroke="#E8684A" stroke-width="2"/><text x="206" y="196" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#C9502F">a scary dip</text>
      </svg><figcaption>Bumpy funds can drop for a while, but have more room to grow over many years. (Illustration, not real data.)</figcaption></figure>`,
    road: () => `<figure class="viz"><div class="road-mini">
        ${[['🛟', 'Money market', '< 1 yr'], ['🛡️', 'Income', '1–3 yrs'], ['⚖️', 'Balanced', '3–5 yrs'], ['🧺', 'Index', '5+ yrs'], ['🚀', 'Equity', '5+ yrs'], ['🪙', 'Gold', '3+ yrs']].map(([e, n, t], i) =>
          `<div class="rm-stop" style="--i:${i}"><span class="rm-dot">${e}</span><b>${n}</b><small>${t}</small></div>`).join('')}
      </div><figcaption>Calm on the left, adventurous on the right. Pension and Shariah funds come in all of these flavours.</figcaption></figure>`,
    fees: () => `<figure class="viz"><div class="fee-viz">
        <p class="fee-intro">PKR 100,000 invested for <b>10 years</b>, growing 12% a year before fees:</p>
        <div class="fee-row"><span class="fee-label">1% yearly fee</span><div class="fee-track"><span class="fee-bar good" style="--w:100%"></span></div><b>≈ PKR 283,900</b></div>
        <div class="fee-row"><span class="fee-label">3% yearly fee</span><div class="fee-track"><span class="fee-bar bad" style="--w:83.4%"></span></div><b>≈ PKR 236,700</b></div>
        <p class="fee-gap">That “small” 2% difference costs about <b>PKR 47,000</b>.</p>
      </div><figcaption>Fees come out every single year, so they add up. (Example numbers, rounded.)</figcaption></figure>`,
    shariah: () => `<figure class="viz"><div class="sieve">
        <div class="sv-in">${['🏭 Cement', '💊 Pharma', '🍺 Alcohol', '🎰 Gambling', '📱 Tech', '🏦 Interest-based bank', '⛽ Oil &amp; gas'].map((t) => `<span>${t}</span>`).join('')}</div>
        <div class="sv-net" aria-hidden="true"><span>🌙 Shariah screen</span></div>
        <div class="sv-out">${['🏭 Cement', '💊 Pharma', '📱 Tech', '⛽ Oil &amp; gas', '📜 Sukuk'].map((t) => `<span>${t}</span>`).join('')}</div>
      </div><figcaption>Banned businesses, and companies with too much interest-based debt, are filtered out.</figcaption></figure>`,
    tax: () => `<figure class="viz"><div class="tax-viz">
        <div class="tx-card"><span class="tx-ico">💸</span><b>Taking profit out?</b><p>The fund company deducts the tax for you before paying you.</p></div>
        <div class="tx-card"><span class="tx-ico">🪪</span><b>Filer or not?</b><p>Being on FBR’s Active Taxpayers List usually means a lower rate.</p></div>
        <div class="tx-card hl"><span class="tx-ico">🧾</span><b>Pension fund?</b><p>You get a tax credit on what you put in, up to a limit.</p></div>
      </div><figcaption>Tax rates change with each budget, so check your fund’s website for the current ones.</figcaption></figure>`,
    start: () => `<figure class="viz"><ol class="start-steps">
        ${[['🎯', 'Pick a goal', 'What is the money for, and when will you need it?'],
           ['🧭', 'Pick a fund type', 'Match it to your time and comfort with ups and downs.'],
           ['🔍', 'Compare 2–3 funds', 'Look at fees, 3-year returns and size.'],
           ['🪪', 'Open an account', 'Online, with your CNIC and a bank account in your name.'],
           ['💵', 'Invest a little', 'Start small. Add a fixed amount every month.'],
           ['🗓️', 'Check in sometimes', 'A look every few months is plenty.']].map(([e, h, p], i) =>
          `<li style="--i:${i}"><span class="ss-n">${i + 1}</span><span class="ss-e">${e}</span><div><b>${h}</b><small>${p}</small></div></li>`).join('')}
      </ol></figure>`,
  };

  /* ---------- The lessons ---------- */
  const LESSONS = [
    { id: 'what-is', emoji: '🍲', tint: '#CFE8D5', mins: 3, title: 'What is a mutual fund?', teaser: 'A big shared pot of money, run by experts.',
      body: `
        <p class="lead">Imagine a thousand people each put in a little money. Together, they have a big pot. A professional, called a <b>fund manager</b>, uses that pot to buy things that can grow, like company shares and government bonds.</p>
        <p>That shared pot is a mutual fund. You don’t need lakhs of rupees or expert knowledge to join. Many funds in Pakistan let you start with a few thousand rupees, and some with even less.</p>
        ${VIZ.pot()}
        <h2>You own “units”, like slices of a cake</h2>
        <p>When you put money in, you get <b>units</b>. If the fund is a cake, a unit is one slice. The more you put in, the more slices you own. When the cake grows, every slice is worth more.</p>
        <h2>Why not just invest on my own?</h2>
        <ul class="ticks">
          <li><b>Spread out:</b> one fund owns many things, so one bad company can’t sink you.</li>
          <li><b>Expert care:</b> someone watches the market full-time, so you don’t have to.</li>
          <li><b>Small amounts:</b> you get a slice of big investments you couldn’t buy alone.</li>
          <li><b>Easy exit:</b> most funds let you take your money out on any working day.</li>
        </ul>
        <h2>Who keeps the money safe?</h2>
        <p>The fund company (called an <b>Asset Management Company</b>, or AMC) makes the decisions, but it doesn’t hold your money. A separate <b>trustee</b>, usually the Central Depository Company (CDC), holds it. Pakistan’s regulator, the <b>SECP</b>, licenses and watches over all of them.</p>
        <p>So the people choosing the investments can’t simply walk off with the cash.</p>`,
      oneLine: 'A mutual fund is a shared pot of money, managed by experts, where you own slices called units.',
      quiz: { q: 'When you invest in a mutual fund, what do you get?', a: ['Units: slices of the fund', 'A fixed monthly salary', 'Part-ownership of the fund company'], right: 0,
        why: 'You get units. Their value rises and falls with the fund’s investments. Nothing is fixed or guaranteed.' } },

    { id: 'nav', emoji: '🏷️', tint: '#DCEBFA', mins: 3, title: 'How your money grows', teaser: 'Meet NAV: the price of one slice.',
      body: `
        <p class="lead">Every working day, the fund adds up the value of everything it owns and divides it by the number of units. The answer is the <b>NAV</b> (Net Asset Value): the price of one unit.</p>
        ${VIZ.nav()}
        <h2>Two ways you earn</h2>
        <ul class="ticks">
          <li><b>The NAV goes up.</b> Your units are worth more than what you paid. This is the main way most funds grow your money.</li>
          <li><b>Payouts.</b> Some funds share part of their profit as a <b>dividend</b>. You can take it as cash, or let it buy you more units (called reinvesting).</li>
        </ul>
        <h2>What “return” means</h2>
        <p>A return is how much your money grew, shown as a percentage. If PKR 10,000 becomes PKR 11,000, that’s a 10% return. The returns funds publish are <b>after</b> their fees, so they show what investors actually got.</p>
        <div class="callout">💡 <b>Myth buster:</b> a fund with a NAV of PKR 10 isn’t “cheaper” than one at PKR 500. You just get more units for your money. What matters is how fast the NAV grows.</div>`,
      oneLine: 'NAV is the price of one unit. When the fund’s investments grow, the NAV rises, and so does your money.',
      quiz: { q: 'Fund A’s NAV is PKR 10. Fund B’s NAV is PKR 500. Which is the better deal?', a: ['Fund A, it’s cheaper', 'Fund B, it’s more valuable', 'You can’t tell from NAV alone'], right: 2,
        why: 'A high or low NAV says nothing about value. Compare how fast each fund has grown, and what it charges.' } },

    { id: 'risk', emoji: '🎢', tint: '#FFE1D2', mins: 3, title: 'Ups, downs and time', teaser: 'Why prices wiggle, and why time helps.',
      body: `
        <p class="lead">A fund’s value changes because the things it owns change in value. Share prices move with company news and the economy. Bond prices move when interest rates change.</p>
        ${VIZ.lines()}
        <h2>More growth usually means more bumps</h2>
        <p>Calm funds (like money market funds) grow slowly and steadily. Adventurous funds (like stock funds) can grow much more, but they can also fall 20% or more in a few months. <b>No investment offers high returns with no risk.</b> If someone promises that, walk away.</p>
        <h2>Time is your best friend</h2>
        <p>Over a few months, anything can happen. Over 5 to 10 years, the bumps of a stock fund tend to smooth out. That’s why:</p>
        <ul class="ticks">
          <li>Money you need <b>soon</b> belongs in <b>calm</b> funds.</li>
          <li>Money you won’t touch for <b>many years</b> can go into <b>growth</b> funds.</li>
        </ul>
        <h2>Don’t panic-sell</h2>
        <p>When markets fall, it’s tempting to pull out. But selling after a drop turns a temporary dip into a real loss. If your goal is still years away, staying put is often the calmer choice.</p>
        <div class="callout">🔥 <b>The hidden risk:</b> doing nothing. When prices rise every year (inflation), money sitting idle quietly buys less and less.</div>`,
      oneLine: 'Bumpier funds can grow more, but only give them money you can leave alone for years.',
      quiz: { q: 'You need money for a wedding in 8 months. Which fund fits better?', a: ['A money market fund', 'A stock fund', 'Whichever had the highest return last year'], right: 0,
        why: 'With only 8 months, a stock fund could be down right when you need the money. A calm fund keeps it steady.' } },

    { id: 'types', emoji: '🧭', tint: '#FBE7B5', mins: 3, title: 'The main kinds of funds', teaser: 'From calm to adventurous, in one tour.',
      body: `
        <p class="lead">Funds are grouped by what they invest in. That decides how calm or bumpy they are, and how long you should stay.</p>
        ${VIZ.road()}
        <dl class="kinds">
          <div><dt>🛟 Money market</dt><dd>Lends money for days or weeks to the government and banks. Very calm. A better home for emergency savings.</dd></div>
          <div><dt>🛡️ Income</dt><dd>Lends for longer, through bonds. Steady, with small wobbles.</dd></div>
          <div><dt>⚖️ Balanced &amp; asset allocation</dt><dd>A mix of shares and bonds in one fund. Middle of the road.</dd></div>
          <div><dt>🧺 Index &amp; ETFs</dt><dd>Copies a ready-made list of top companies. Low fees, moves with the market.</dd></div>
          <div><dt>🚀 Equity</dt><dd>Mostly company shares. The bumpiest, with the most room to grow.</dd></div>
          <div><dt>🪙 Gold</dt><dd>Follows the gold price. A shield when the rupee weakens.</dd></div>
          <div><dt>🧾 Pension (VPS)</dt><dd>For retirement, with a tax break. You choose a mix of the kinds above.</dd></div>
          <div><dt>🌙 Shariah-compliant</dt><dd>Halal versions of all of the above.</dd></div>
        </dl>
        <h2>A simple rule of thumb</h2>
        <p>Match the fund to <b>when you’ll need the money</b>: under a year, money market; 1 to 3 years, income; 3 to 5 years, balanced; 5 years or more, equity or index.</p>
        <p><a class="inline-cta" href="explore.html">See every kind on the Explore page →</a></p>`,
      oneLine: 'Pick the kind of fund by when you’ll need your money, then compare funds of that kind.',
      quiz: { q: 'Which kind of fund usually has the biggest ups and downs?', a: ['Money market', 'Income', 'Equity (stocks)'], right: 2,
        why: 'Equity funds own company shares, which swing the most, and can also grow the most over time.' } },

    { id: 'fees', emoji: '🧾', tint: '#FFD9E2', mins: 3, title: 'Fees: the quiet cost', teaser: 'Small percentages, big difference.',
      body: `
        <p class="lead">Funds charge for running the show. The fees look tiny, but they come out every year, so they’re worth comparing.</p>
        <h2>The three fees to look for</h2>
        <ul class="ticks">
          <li><b>Yearly fee</b> (Total Expense Ratio, or TER). Taken bit by bit from the fund every day. It’s already counted in the NAV and the published returns.</li>
          <li><b>Entry fee</b> (front-end load). A one-time cut when you invest. A 2% entry fee on PKR 100,000 means PKR 2,000 is gone on day one. Many funds charge 0%, especially online.</li>
          <li><b>Exit fee</b> (back-end load). Some funds charge this if you leave early.</li>
        </ul>
        ${VIZ.fees()}
        <h2>Where to find them</h2>
        <p>Every fund publishes a monthly <b>Fund Manager Report</b> (FMR) and a <b>Key Fact Statement</b> on its website. The fees are listed there. Our comparison pages show them too.</p>
        <div class="callout">💡 For calm funds like money market funds, returns are very similar, so <b>lower fees often decide the winner</b>.</div>`,
      oneLine: 'Compare the yearly fee and entry fee. A couple of percent a year adds up to a lot.',
      quiz: { q: 'You invest PKR 50,000 in a fund with a 2% entry fee. How much actually gets invested?', a: ['PKR 50,000', 'PKR 49,000', 'PKR 48,000'], right: 1,
        why: '2% of 50,000 is 1,000, which goes to the entry fee. The other PKR 49,000 buys your units.' } },

    { id: 'shariah', emoji: '🌙', tint: '#D5EFE9', mins: 2, title: 'Shariah-compliant investing', teaser: 'Halal options for every goal.',
      body: `
        <p class="lead">Shariah-compliant funds follow Islamic finance rules. In Pakistan you’ll find them in every flavour, from calm to adventurous.</p>
        ${VIZ.shariah()}
        <h2>How they’re different</h2>
        <ul class="ticks">
          <li><b>No interest (riba).</b> Profit comes from Islamic instruments like <b>sukuk</b> (Islamic bonds), Islamic bank deposits, and shares of permitted companies.</li>
          <li><b>Screened companies.</b> Businesses like alcohol, gambling and conventional banking are out, and so are companies with too much interest-based debt.</li>
          <li><b>A Shariah board or adviser</b> of qualified scholars approves what the fund can buy.</li>
          <li><b>Purification.</b> If a small amount of non-halal income slips in, it’s given to charity.</li>
        </ul>
        <h2>Do they earn less?</h2>
        <p>Not necessarily. Their returns are usually close to the regular (conventional) versions. Compare them the same way: fees, track record and fund size.</p>`,
      oneLine: 'Shariah-compliant funds avoid interest and banned businesses, with scholars checking every investment.',
      quiz: { q: 'Who decides what a Shariah-compliant fund may invest in?', a: ['The investors, by vote', 'A Shariah board or adviser of scholars', 'The stock exchange'], right: 1,
        why: 'Each Shariah-compliant fund has qualified scholars who approve its investments and rules.' } },

    { id: 'tax', emoji: '🏛️', tint: '#E6DDF7', mins: 3, title: 'Tax and pension funds', teaser: 'What the government takes, and gives back.',
      body: `
        <p class="lead">You pay tax on the profit you make from funds. The good news: it’s mostly handled for you.</p>
        ${VIZ.tax()}
        <h2>Tax on your profit</h2>
        <p>When you take money out at a profit, the fund company works out the tax (called <b>capital gains tax</b>) and deducts it before paying you. Dividends are taxed the same way, at the source.</p>
        <p>Being a <b>filer</b> (on FBR’s Active Taxpayers List) usually means a lower rate than a non-filer. Rates can change with each year’s budget, so check your fund’s website for the current ones.</p>
        <h2>Pension funds: a tax break</h2>
        <p>Voluntary Pension Schemes (VPS) are funds made for retirement. What you put in earns you a <b>tax credit</b>, which lowers your income tax, up to a limit set by tax law.</p>
        <p>The catch: the money is meant to stay until retirement. Taking it out early can mean paying back some of the tax you saved.</p>
        <div class="callout">💡 Ask your fund company for a yearly <b>tax certificate</b>. It makes filing your tax return much easier.</div>`,
      oneLine: 'Tax on fund profits is deducted for you, and pension funds can lower your income tax.',
      quiz: { q: 'Who usually deducts the tax on your fund profits?', a: ['You pay it at the bank yourself', 'The fund company, when it pays you', 'Nobody, fund profits are tax-free'], right: 1,
        why: 'The fund company deducts the tax before paying you, so most people don’t have to do anything extra.' } },

    { id: 'start', emoji: '🚀', tint: '#CFE8D5', mins: 3, title: 'How to start, step by step', teaser: 'From zero to your first investment.',
      body: `
        <p class="lead">Starting is easier than most people think. Most fund companies in Pakistan let you open an account online in one sitting.</p>
        ${VIZ.start()}
        <h2>What you’ll need</h2>
        <ul class="ticks">
          <li>Your <b>CNIC</b></li>
          <li>A <b>bank account</b> in your own name</li>
          <li>A <b>mobile number</b> registered in your name</li>
        </ul>
        <p>The fund company checks your details (called KYC). This usually takes a day or two. Then you transfer money from your bank and you get your units.</p>
        <h2>The monthly habit</h2>
        <p>Investing a fixed amount every month (sometimes called a <b>SIP</b>, systematic investment plan) is one of the simplest ways to grow. When prices are low, your money buys more units. When they’re high, it buys fewer. Over time, it evens out.</p>
        <h2>Stay safe</h2>
        <ul class="ticks warn">
          <li>Only invest with <b>SECP-licensed</b> fund companies. All of them are listed on MUFAP’s website.</li>
          <li>Pay only into the <b>fund’s official account</b>, never into a person’s account.</li>
          <li>Ignore anyone promising <b>“guaranteed” high profit</b>, especially on WhatsApp or social media.</li>
        </ul>`,
      oneLine: 'Pick a goal, compare a few funds, open an account online, and start small every month.',
      quiz: { q: 'Someone on WhatsApp offers a fund with “guaranteed 5% profit every month”. What should you do?', a: ['Send a small amount to test it', 'Ignore it, and only use licensed fund companies', 'Share it with friends first'], right: 1,
        why: 'Real funds never guarantee high returns. 5% a month would be over 70% a year. That’s a classic scam.' } },
  ];

  /* ---------- Progress ---------- */
  const KEY = 'sprout-read';
  const read = new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
  const save = () => localStorage.setItem(KEY, JSON.stringify([...read]));

  /* ---------- Lesson list ---------- */
  const pathList = document.getElementById('pathList');
  function renderHome() {
    pathList.innerHTML = LESSONS.map((l, i) => `
      <li class="stone reveal ${read.has(l.id) ? 'done' : ''}" style="--tint:${l.tint}; --i:${i}">
        <span class="stone-n" aria-hidden="true">${read.has(l.id) ? '✓' : i + 1}</span>
        <a class="stone-card" href="#/${l.id}">
          <span class="stone-emoji" aria-hidden="true">${l.emoji}</span>
          <span class="stone-text">
            <small>Lesson ${i + 1} · ${l.mins} min read${read.has(l.id) ? ' · <b>Read ✓</b>' : ''}</small>
            <b>${l.title}</b>
            <span>${l.teaser}</span>
          </span>
          <svg class="stone-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
      </li>`).join('');
    const n = LESSONS.filter((l) => read.has(l.id)).length;
    document.getElementById('ringNum').textContent = `${n}/${LESSONS.length}`;
    document.getElementById('ringFg').style.strokeDashoffset = 113.1 * (1 - n / LESSONS.length);
    document.getElementById('ringText').textContent = n === 0 ? 'Ready when you are' : n === LESSONS.length ? 'All done, well read! 🎉' : `${n} down, ${LESSONS.length - n} to go`;
    const next = LESSONS.find((l) => !read.has(l.id)) || LESSONS[0];
    const btn = document.getElementById('startBtn');
    btn.href = `#/${next.id}`;
    btn.firstChild.textContent = n === 0 ? 'Start lesson 1 ' : n === LESSONS.length ? 'Read again ' : `Continue: lesson ${LESSONS.indexOf(next) + 1} `;
    observe();
  }

  /* ---------- One lesson ---------- */
  const view = document.getElementById('lessonView');
  function renderLesson(l) {
    const i = LESSONS.indexOf(l);
    const prev = LESSONS[i - 1], next = LESSONS[i + 1];
    document.title = `${l.title} · Learn · Sprout`;
    view.style.setProperty('--tint', l.tint);
    view.innerHTML = `
      <a class="back" href="#/">← All lessons</a>
      <header class="ls-head">
        <span class="ls-emoji" aria-hidden="true">${l.emoji}</span>
        <p class="ls-meta">Lesson ${i + 1} of ${LESSONS.length} · ${l.mins} min read</p>
        <h1>${l.title}</h1>
        <div class="ls-dots" aria-hidden="true">${LESSONS.map((x, k) => `<a href="#/${x.id}" class="${k === i ? 'cur' : read.has(x.id) ? 'done' : ''}" tabindex="-1"></a>`).join('')}</div>
      </header>
      <div class="ls-body">${l.body}</div>
      <aside class="one-line"><span>✍️ In one line</span><p>${l.oneLine}</p></aside>
      <section class="quiz" aria-labelledby="qz">
        <p class="quiz-tag">Quick check</p>
        <h2 id="qz">${l.quiz.q}</h2>
        <div class="quiz-opts">${l.quiz.a.map((a, k) => `<button type="button" data-k="${k}">${a}</button>`).join('')}</div>
        <p class="quiz-why" hidden></p>
      </section>
      <nav class="ls-nav" aria-label="Lesson navigation">
        ${prev ? `<a class="ls-prev" href="#/${prev.id}"><small>← Previous</small><b>${prev.title}</b></a>` : '<span></span>'}
        ${next ? `<a class="ls-next" href="#/${next.id}"><small>Next →</small><b>${next.emoji} ${next.title}</b></a>`
               : `<a class="ls-next final" href="explore.html"><small>You’ve finished! Next →</small><b>🧭 Start exploring real funds</b></a>`}
      </nav>`;
    // quiz
    const why = view.querySelector('.quiz-why');
    view.querySelector('.quiz-opts').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const ok = +b.dataset.k === l.quiz.right;
      view.querySelectorAll('.quiz-opts button').forEach((x) => {
        x.disabled = true;
        if (+x.dataset.k === l.quiz.right) x.classList.add('right');
      });
      if (!ok) b.classList.add('wrong');
      why.hidden = false;
      why.innerHTML = `<b>${ok ? '🎉 Spot on!' : '🤔 Not quite.'}</b> ${l.quiz.why}`;
      markRead(l);
    });
    current = l; // marked as read once the reader scrolls to the summary (see updateBar)
    observe();
  }
  function markRead(l) { if (!read.has(l.id)) { read.add(l.id); save(); } }

  /* ---------- Router (#/lesson-id) ---------- */
  const home = document.getElementById('homeView');
  const crumbs = document.getElementById('crumbs');
  function route() {
    const id = location.hash.replace(/^#\/?/, '');
    const l = LESSONS.find((x) => x.id === id);
    home.hidden = !!l; view.hidden = !l;
    document.body.classList.toggle('reading', !!l);
    crumbs.innerHTML = l
      ? `<a href="index.html">Home</a><span aria-hidden="true">›</span><a href="#/">Learn</a><span aria-hidden="true">›</span><span aria-current="page">Lesson ${LESSONS.indexOf(l) + 1}</span>`
      : `<a href="index.html">Home</a><span aria-hidden="true">›</span><span aria-current="page">Learn</span>`;
    window.scrollTo(0, 0); // before rendering, so the "reached the end" check starts from the top
    if (l) renderLesson(l); else { document.title = 'Learn the basics · Sprout'; renderHome(); }
    updateBar();
  }
  window.addEventListener('hashchange', route);

  /* ---------- Reading progress bar ---------- */
  const bar = document.getElementById('readBar');
  let current = null;
  function updateBar() {
    if (view.hidden) { bar.style.width = '0'; current = null; return; }
    const r = view.getBoundingClientRect();
    const total = r.height - innerHeight * 0.6;
    bar.style.width = Math.max(0, Math.min(100, (-r.top / total) * 100)) + '%';
    const end = view.querySelector('.one-line');
    if (current && scrollY > 0 && end && end.getBoundingClientRect().top < innerHeight * 0.8) markRead(current);
  }
  window.addEventListener('scroll', updateBar, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  function observe() {
    document.querySelectorAll('.reveal:not(.in), .viz:not(.in)').forEach((el) => io.observe(el));
  }

  route();
})();
