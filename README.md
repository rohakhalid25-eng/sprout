# Sprout 🌱 — mutual funds, minus the jargon

A friendly website for people in Pakistan who want to start investing in mutual funds but don't know where to begin.

- **Start Learning** (`learn.html`): eight short, simply worded readings on how mutual funds work.
- **Start Exploring** (`explore.html`): fund types matched to goals ("If you want to…").
- **Compare funds** (`fund.html?type=…`): real Pakistani funds of each type, compared on returns, fees and size, with a link to each fund's official page.

It's a plain static site (HTML, CSS and JavaScript, no build step), hosted on GitHub Pages.

## Data

Fund numbers come from [MUFAP](https://www.mufap.com.pk) (Mutual Funds Association of Pakistan), as of the date shown on each comparison page. Official links were collected from each fund company's website.

- `data/funds.js`: the data the site uses.
- `data/mufap.json` and `data/links.txt`: the raw sources it was built from.

## Disclaimer

Sprout is for learning only and isn't financial advice. Mutual fund investments carry market risk; read each scheme's documents before investing.
