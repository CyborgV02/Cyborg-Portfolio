# Portfolio

A one-page game developer portfolio. Plain JavaScript + Vite, no frameworks, no backend.
Every project gets its own page automatically.

## 0. Important: do NOT double-click the main `index.html`
The `index.html` in this folder is the *source* file and shows a white page if opened directly.
Use one of these instead:
- `npm run dev` for a live preview while you edit, or
- `npm run build`, then open `dist/index.html` (this built file works with a double-click).

## 1. Run it on your computer
Install Node.js (https://nodejs.org), then in this folder:
```
npm install
npm run dev        # opens a live preview, updates when you save
```

## 2. Where to change things
| I want to…                                   | Edit this file             |
|----------------------------------------------|----------------------------|
| Add / edit / remove / reorder projects        | `src/data/projects.js`     |
| Name, intro, links, About, Work Experience    | `src/data/site.js`         |
| Profile photo                                 | put it in `public/images/`, set `pfp` in `site.js` |
| CV                                            | put `cv.pdf` in `public/`  |
| Colours and fonts                             | top of `src/style.css`     |
| Page title / Google description               | `index.html`               |

## 3. Add a project (3 steps)
1. Create `public/projects/<slug>/` and put your screenshots/videos in it.
2. Copy the template at the top of `src/data/projects.js` into the list and fill it in.
3. Save. The card and its own page (`#/project/<slug>`) appear automatically.

Images, videos and links: see the comments in `projects.js`. Missing image? Leave it empty and a placeholder is shown.

## 4. Publish on GitHub Pages
1. Create a GitHub repository and push this folder to its `main` branch.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site. Your link will be
   `https://<username>.github.io/<repo>/` (name the repo `<username>.github.io` for a shorter link).

## Notes
- Page links use `#/` (for example `#/project/my-game`) because GitHub Pages cannot do other URL styles.
- Use only your own screenshots and recordings, or assets you have the licence for.
