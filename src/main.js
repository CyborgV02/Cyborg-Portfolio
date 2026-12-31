// =====================================================================
//  MAIN.JS: builds the pages from your data. You usually DON'T edit this.
//  Edit instead:
//    - src/data/projects.js  -> add/change/remove projects
//    - src/data/site.js      -> name, intro, links, about, work experience
//    - src/style.css         -> colours, fonts, spacing (see the top of the file)
//  Only edit this file if you want to change the page STRUCTURE
//  (for example add a new section). Look for the "EDIT HERE" notes.
// =====================================================================
import './style.css';
import { site } from './data/site.js';
import { projects as rawProjects } from './data/projects.js';

// ---------- 1. PREPARE PROJECT DATA ----------
// Fills in missing fields with safe defaults so a project with fewer fields
// (like the small samples) never breaks the page, hides projects marked
// `hidden: true`, and sorts by displayOrder.
const all = rawProjects
  .map((p) => ({
    description: '', fullDescription: [], category: '', role: '',
    responsibilities: [], teamSize: '', developmentDuration: '', technologies: [], badges: [],
    thumbnail: '', gallery: [], videos: [], externalLinks: [],
    featured: false, displayOrder: 99, ...p,
  }))
  .filter((p) => !p.hidden)
  .sort((a, b) => a.displayOrder - b.displayOrder);

// Friendly warning in the browser console (F12) if a project is missing basics.
all.forEach((p) => {
  if (!p.slug || !p.title) console.warn('A project is missing "slug" or "title":', p);
});
// Two projects with the same slug would overwrite each other's page.
const slugs = all.map((p) => p.slug);
slugs.filter((s, i) => slugs.indexOf(s) !== i).forEach((s) => console.warn('Duplicate slug:', s));

// The big project on the home page = first one with featured:true, otherwise the first.
const featured = all.find((p) => p.featured) || all[0];
const others = all.filter((p) => p !== featured);

// ---------- 2. SMALL HELPERS ----------
const $ = (sel, root = document) => root.querySelector(sel);

// Turns 'projects/my-game/thumb.jpg' into a working URL (handles GitHub Pages sub-folders).
const asset = (path) =>
  /^(https?:)?\/\//.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\/+/, '');
const steamIcon = (className) =>
  `<img class="${className}" src="${asset('images/Steam_icon_logo.svg')}" alt="" aria-hidden="true">`;

const themeStorageKey = 'portfolio-theme';
let savedTheme = 'light';
try {
  savedTheme = localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light';
} catch (error) {
  console.warn('Could not read the saved theme preference:', error);
}
document.documentElement.dataset.theme = savedTheme;

const themeToggle = () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  return `<button class="btn btn-white btn-sm theme-toggle" id="theme-toggle" type="button" aria-pressed="${isDark}" aria-label="Switch to ${isDark ? 'light' : 'dark'} mode">${isDark ? 'Light mode' : 'Dark mode'}</button>`;
};

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  const button = $('#theme-toggle');
  if (button) {
    button.textContent = isDark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  }
  $('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#0E1726' : '#0070EC');
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    console.warn('Could not save the theme preference:', error);
  }
}

// Accepts a string or a list of strings and returns <p> paragraphs.
const paragraphs = (t) => (Array.isArray(t) ? t : [t]).filter(Boolean).map((x) => `<p>${x}</p>`).join('');

// Shows the image if there is one, otherwise a clearly labelled placeholder box.
const picture = (src, alt, label, extra = '') =>
  src
    ? `<img class="pt" src="${asset(src)}" alt="${alt}" loading="lazy" ${extra}>`
    : `<div class="ph pt" role="img" aria-label="${alt}">${label}</div>`;

const projectRoleBadges = (p) => [
  p.projectType && `<span class="tag tag-orange">${p.projectType}</span>`,
  p.organization && `<span class="tag tag-orange">${p.organization}</span>`,
].filter(Boolean).join('');

// ---------- 3. PAGE PIECES ----------

// NAVBAR. EDIT HERE to rename/add menu links: href="#/work" scrolls to the section with id="work".
const header = () => `
  <header class="site-header" id="top">
    <a class="logo" href="#/">${site.name}</a>
    <nav class="nav" id="nav" aria-label="Primary">
      <a class="nl" href="#/work">Work</a>
      <a class="nl" href="#/about">About</a>
      <a class="nl" href="#/experience">Experience</a>
      <a class="nl" href="#/contact">Contact</a>
    </nav>
    <div class="header-actions">
      ${site.cv ? `<a class="btn btn-sm" href="${asset(site.cv)}" download>Download CV ↓</a>` : ''}
      ${themeToggle()}
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M3 7h18M3 17h18"/></svg>
      </button>
    </div>
  </header>`;

// HERO (top of home page). Text comes from src/data/site.js.
const hero = () => `
  <section class="hero">
    <div class="hero-text">
      <span class="tag tag-orange">${site.title}</span>
      <h1 class="px">${site.headline}</h1>
      <p class="lead">${site.intro}</p>
      <div class="btn-row">
        <a class="btn" href="#/work">See projects</a>
        <a class="btn btn-white" href="#/contact">Contact me</a>
      </div>
    </div>
    <div class="pfp card">
      ${site.pfp
        ? `<img src="${asset(site.pfp)}" alt="Photo of ${site.name}">`
        : `<div class="ph" role="img" aria-label="Profile photo placeholder">Profile photo<br>(set it in site.js)</div>`}
      ${site.pfpLabel ? `<div class="px pfp-label">${site.pfpLabel}</div>` : ''}
    </div>
  </section>`;

// PROJECT CARDS. The look is in style.css (.card, .pc, .featured).
const cardBig = (p) => `
  <article class="card pc featured">
    <div class="tw"><a href="#/project/${p.slug}">${picture(p.thumbnail, `${p.title} thumbnail`, 'Project thumbnail missing<br>add one in projects.js')}</a></div>
    <div class="featured-body">
      ${projectBadges(p)}
      <h3><a href="#/project/${p.slug}">${p.title}</a></h3>
      <p>${p.description}</p>
      <div class="meta-line">${p.role ? `Role: ${p.role}${projectRoleBadges(p)}` : ''}${p.teamSize ? ` · Team: ${p.teamSize}` : ''}</div>
      <div class="tags">${p.technologies.map((t) => `<span class="tag tag-white">${t}</span>`).join('')}</div>
      <a class="btn vb" href="#/project/${p.slug}">View project →</a>
    </div>
  </article>`;

const cardSmall = (p) => `
  <article class="card pc">
    <div class="tw"><a href="#/project/${p.slug}">${picture(p.thumbnail, `${p.title} thumbnail`, 'Thumbnail missing')}</a></div>
    <div class="card-body">
      ${projectBadges(p)}
      <h3><a href="#/project/${p.slug}">${p.title}</a></h3>
      <p>${p.description}</p>
      <a class="vl" href="#/project/${p.slug}">View project →</a>
    </div>
  </article>`;

const projectBadges = (p) => p.badges.length
  ? `<div class="tags">${p.badges.map((badge) => {
    const variant = badge.variant ? ` tag-${badge.variant}` : '';
    return badge.url
      ? `<a class="tag tag-link${variant}" href="${badge.url}" target="_blank" rel="noopener">${badge.icon === 'steam' ? steamIcon('tag-icon') : ''}${badge.label}</a>`
      : `<span class="tag${variant}">${badge.label}</span>`;
  }).join('')}</div>`
  : '';

// ---------- 4. HOME PAGE ----------
const home = () => `
  ${header()}
  <main>
    ${hero()}

    <!-- WORK: the big featured project + smaller ones. Projects come from projects.js -->
    <section id="work" class="section">
      <h2 class="h2">Projects</h2>
      ${all.length
        ? cardBig(featured) + (others.length ? `<div class="grid-3">${others.map(cardSmall).join('')}</div>` : '')
        : '<p>Projects coming soon.</p>'}
    </section>

    <!-- ABOUT: text from site.about -->
    <section id="about" class="section band-orange">
      <div class="narrow">
        <h2 class="h2">About</h2>
        ${site.about.map((t) => `<p class="big">${t}</p>`).join('')}
      </div>
    </section>

    <!-- WORK EXPERIENCE: from site.experience -->
    <section id="experience" class="section">
      <h2 class="h2">Work Experience</h2>
      ${site.experience.map((e) => `
        <div class="job">
          <div class="px job-dates">${e.dates}</div>
          <div class="card job-card">
            <div class="job-top">
              <div><h3>${e.role}</h3><div class="company">${e.company}</div></div>
              ${e.current || e.voluntary || e.tenure ? `<div class="tags">${e.current ? '<span class="tag tag-orange">CURRENT</span>' : ''}${e.voluntary ? '<span class="tag">VOLUNTEER</span>' : ''}${e.tenure ? `<span class="tag tag-green">${e.tenure}</span>` : ''}</div>` : ''}
            </div>
            ${e.summary ? `<p>${e.summary}</p>` : ''}
            ${e.points?.length ? `<ul>${e.points.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
          </div>
        </div>`).join('')}
    </section>

    <!-- CONTACT: email + links from site.js -->
    <section id="contact" class="section band-blue">
      <h2 class="px contact-title">Let’s build<br>something.</h2>
      <div class="btn-row">
        ${site.email ? `<a class="btn" href="mailto:${site.email}">${site.email}</a>` : ''}
        ${site.links.map((l) => `<a class="btn btn-white" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}
      </div>
    </section>
  </main>
  ${footer()}`;

// ---------- 5. PROJECT PAGE ----------
// One template used by EVERY project. Layout is the same for all; only the data changes.
const projectPage = (p) => {
  const related = all.filter((x) => x !== p).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 2);
  const meta = [['ROLE', p.role], ['TEAM', p.teamSize], ['TIME', p.developmentDuration]].filter((m) => m[1]);
  return `
  <header class="site-header">
    <a class="logo" href="#/">${site.name}</a>
    <div class="header-actions">${themeToggle()}<a class="btn btn-white btn-sm" href="#/work">← Back to all projects</a></div>
  </header>
  <main class="project">
    ${projectBadges(p)}
    <h1 class="px">${p.title}</h1>
    <p class="lead">${p.description}</p>
    ${meta.length ? `<div class="meta-grid">${meta.map(([k, v]) => `<div class="card meta"><div class="px">${k}</div><strong>${v}</strong>${k === 'ROLE' ? projectRoleBadges(p) : ''}</div>`).join('')}</div>` : ''}

    <div class="card main-shot">${picture(p.thumbnail, `${p.title} main image`, 'Main thumbnail missing<br>add one in projects.js')}</div>

    <div class="project-cols">
      <div>
        <h2 class="h2 h2-sm">About</h2>${paragraphs(p.fullDescription) || paragraphs(p.description)}
        ${p.responsibilities.length ? `<h2 class="h2 h2-sm">My part</h2><ul>${p.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}
      </div>
      <aside>
        ${p.technologies.length ? `<div class="px side-label">TECH</div><div class="tags">${p.technologies.map((t) => `<span class="tag tag-white">${t}</span>`).join('')}</div>` : ''}
        ${p.externalLinks.length ? `<div class="px side-label">LINKS</div><div class="link-list">${p.externalLinks.map((l) => `<a class="btn btn-white" href="${l.url}" target="_blank" rel="noopener">${l.icon === 'steam' ? steamIcon('btn-icon') : ''}${l.label}${l.icon === 'steam' ? '' : ' →'}</a>`).join('')}</div>` : ''}
      </aside>
    </div>

    ${p.videos.length ? `<h2 class="h2 h2-sm">Gameplay</h2><div class="videos">${p.videos.map(video).join('')}</div>` : ''}

    ${p.gallery.length ? `<h2 class="h2 h2-sm">Screenshots</h2>
      <div class="gallery">${p.gallery.map((g) => `
        <figure class="card shot">${g.src
          ? `<button class="zoom" data-zoom="${asset(g.src)}" data-alt="${g.alt || ''}" aria-label="Enlarge: ${g.alt || 'screenshot'}"><img class="pt" src="${asset(g.src)}" alt="${g.alt || ''}" loading="lazy"></button>`
          : `<div class="ph">${g.alt || 'Screenshot missing'}</div>`}</figure>`).join('')}</div>` : ''}

    ${related.length ? `<h2 class="h2 h2-sm">More projects</h2><div class="grid-2">${related.map(cardSmall).join('')}</div>` : ''}
  </main>
  ${footer()}`;
};

// VIDEO PLAYER. mp4 files play with controls (no autoplay).
// YouTube/Vimeo load only after a click (fast page, no tracking until you press play).
const video = (v) =>
  v.type === 'mp4'
    ? `<div class="card vid"><video controls preload="metadata" playsinline src="${asset(v.src)}" ${v.poster ? `poster="${asset(v.poster)}"` : ''}></video></div>`
    : `<div class="card vid"><button class="vface" data-embed="${v.type}" data-id="${v.src}" data-title="${v.title || 'Video'}">▶ ${v.title || 'Play video'}</button></div>`;

const footer = () => `<footer class="site-footer"><span>© ${new Date().getFullYear()} ${site.name}</span><a href="#/">Back to top ↑</a></footer>`;

const notFound = () => `${header()}<main class="project"><h1 class="px">Page not found</h1><p class="lead">That project does not exist.</p><a class="btn" href="#/">Go home</a></main>${footer()}`;

// ---------- 6. ROUTER ----------
// GitHub Pages cannot do "clean" URLs, so pages use the part after # :
//    #/                -> home         #/work, #/about ... -> home + scroll to section
//    #/project/<slug>  -> project page
const app = $('#app');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let observer;

function render() {
  const [route, arg] = location.hash.replace(/^#\/?/, '').split('/');
  observer?.disconnect();

  if (route === 'project') {
    const p = all.find((x) => x.slug === arg);
    app.innerHTML = p ? projectPage(p) : notFound();
    document.title = p ? `${p.title} | ${site.name}` : `Not found | ${site.name}`;
    window.scrollTo(0, 0);
    return;
  }

  // Home (re-draw only if we are coming from another page)
  if (!$('.hero')) app.innerHTML = home();
  document.title = `${site.name} | ${site.title}`;
  const target = route && document.getElementById(route);
  target ? target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) : window.scrollTo(0, 0);
  highlightNav();
}

// Highlights the nav link of the section you are looking at.
function highlightNav() {
  const links = [...document.querySelectorAll('.nl')];
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#/${e.target.id}`));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
}

// ---------- 7. INTERACTIONS (menu, video embeds, image zoom) ----------
document.addEventListener('click', (e) => {
  const t = e.target;

  if (t.closest('#theme-toggle')) {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  }

  // Mobile menu open/close
  const burger = t.closest('#burger');
  const link = t.closest('.nav a');
  if (burger || link) {
    const open = burger ? !$('.site-header').classList.contains('open') : false;
    $('.site-header').classList.toggle('open', open);
    $('#burger')?.setAttribute('aria-expanded', open);
  }

  // Click-to-load YouTube / Vimeo
  const face = t.closest('.vface');
  if (face) {
    const { embed, id, title } = face.dataset;
    const src = embed === 'youtube' ? `https://www.youtube-nocookie.com/embed/${id}` : `https://player.vimeo.com/video/${id}`;
    face.outerHTML = `<iframe src="${src}" title="${title}" allowfullscreen loading="lazy" allow="fullscreen; picture-in-picture"></iframe>`;
  }

  // Screenshot zoom (uses a native <dialog>; Esc closes it)
  const zoom = t.closest('.zoom');
  if (zoom) {
    const dlg = $('#lightbox');
    dlg.innerHTML = `<img src="${zoom.dataset.zoom}" alt="${zoom.dataset.alt}"><button class="btn btn-sm" autofocus>Close ✕</button>`;
    dlg.showModal();
  }
  if (t.id === 'lightbox' || t.closest('#lightbox button')) $('#lightbox').close();
});

// The zoom <dialog> lives outside #app so it survives page changes.
document.body.insertAdjacentHTML('beforeend', '<dialog id="lightbox" aria-label="Enlarged screenshot"></dialog>');

window.addEventListener('hashchange', render);
render();
