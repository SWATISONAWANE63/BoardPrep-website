# BoardPrep

Your Success Starts With Preparation.

## Run it
You need Node.js 22.12 or newer (check with `node -v`).

    cd boardprep/frontend
    npm install
    npm run dev

Open the address shown (usually http://localhost:5173). Press Ctrl+C to stop.

Other commands: `npm run lint`, `npm run build`, `npm run preview`.

## Where things are (inside frontend/src)
| Folder | Purpose |
|---|---|
| components/ | Reusable UI pieces (navbar, cards, hero) |
| pages/ | One file per page type |
| layouts/ | Navbar + page + footer |
| data/ | Demo content and site settings |
| services/ | Gets data. Phase 3 swaps demo data for the API here |
| hooks/ | Reusable React logic (page title) |
| styles/ | Tailwind and the colour theme |

## Common changes
- Add a demo paper: add it to `data/demoContent.json`, then run `python tools/generate_demo_pdfs.py` from the project root.
- Contact email and social links: `data/siteConfig.js`.
- Colours and font: `styles/index.css`.

## Test checklist
1. Switch board and class: subjects, papers and materials change.
2. Tap a subject, then tap it again.
3. Search "physics 2025", then "zzz", then clear.
4. Download and preview a DEMO PDF.
5. Answer a sample question.
6. Narrow the window: the menu button appears.
7. Open every navigation and footer link.

## Phases
1. Homepage with demo data (done)
2. Papers, materials and mock test pages
3. Spring Boot + MySQL
4. Login, dashboards, uploads
5. SEO, testing, security, deployment

`backend/` and `database/` are added in Phase 3.

## Before launch
- Get written permission or a licence for any board or publisher material.
- Have the privacy policy and terms reviewed.
- Configure your host to serve index.html for unknown paths, so page refreshes work.
