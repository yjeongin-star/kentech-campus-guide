# KENTECH Campus Guide (Unofficial)

An unofficial, student-made web service that helps **prospective students and visitors** get to know the KENTECH (Korea Institute of Energy Technology) campus before they visit.

KENTECH opened in 2022 and its campus is still being built, so information about buildings and student life is spread across news articles and official notices. This site puts it in one place and turns it into three interactive tools.

**Live site:** https://kentech-campus-guide.vercel.app

> This project was made for *Introduction to AI Programming (2026 Fall), Assignment 3*. It is not affiliated with the official KENTECH website. For official information, visit [kentech.ac.kr](https://www.kentech.ac.kr).

## Main features

| Page | Feature | What it does |
|---|---|---|
| Home (`index.html`) | Overview | Key numbers about KENTECH and links to the three tools |
| Campus (`campus.html`) | Campus Explorer | Filter buildings by category, search by keyword, open a modal with details and a visit tip |
| Field Finder (`fields.html`) | Field Finder quiz | 5 questions with a progress bar and Back button; scores all six research fields and shows the best match (ties shown together) |
| Visit Planner (`visit.html`) | Visit Planner + FAQ | Form input creates a personal checklist of stops; progress is saved in `localStorage`. FAQ accordion with keyword filter |

All pages share one navigation bar (with a mobile menu) and are responsive.

## Tech stack

- HTML5, CSS3, vanilla JavaScript (no framework, no build step)
- `localStorage` for saving the visit checklist in the browser
- Deployed on Vercel as a static site

## Project structure

```
kentech-campus-guide/
├── index.html      # Home
├── campus.html     # Campus Explorer
├── fields.html     # Field Finder quiz + six fields overview
├── visit.html      # Visit Planner + FAQ
├── style.css       # Shared styles (layout, components, responsive rules)
├── data.js         # All content: buildings, fields, quiz, FAQ
├── script.js       # Page logic (filter/search, modal, quiz, planner, FAQ)
└── README.md
```

Content is kept in `data.js` and logic in `script.js`, so text can be updated without touching the code that renders it.

## Run locally

No installation is needed.

1. Clone the repository
   ```bash
   git clone https://github.com/yjeongin-star/kentech-campus-guide.git
   cd kentech-campus-guide
   ```
2. Open `index.html` in a web browser.

Or serve it with a local server (optional):
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

The repository is connected to Vercel. Vercel serves the static files directly (Framework preset: *Other*, no build command). Every push to `main` redeploys the site.

Deployment URL: https://kentech-campus-guide.vercel.app

## Content sources

Campus facts (opening dates, building facilities, number of undergraduates, six research fields) are based on public news reports about KENTECH published in 2024–2026, including Money Today (Feb 2025), News1 (Feb 2025), Electronic Times (Feb 2025), Segye Ilbo (Jun 2026) and the KENTECH Graduate School news page. Details may change, so always check the official website.

## Author

Jeongin Yoon, Department of Energy Engineering, KENTECH
