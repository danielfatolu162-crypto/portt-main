/* =========================================================
   DANIEL PORTFOLIO - JAVASCRIPT
   ---------------------------------------------------------
   1. PROJECTS LIST  <-- add or edit your projects here
   2. Gallery images (VeriSight)
   3. Theme, mobile menu, active link, reveal
   4. Project cards + filters
   5. Gallery (lightbox)
   6. EmailJS contact form
   ========================================================= */


/* =========================================================
   1. PROJECTS LIST
   ---------------------------------------------------------
   TO ADD A PROJECT: copy one block, paste it at the TOP of the
   list (newest first), and change the values.

   id       : short unique name, no spaces. Also the thumbnail name:
              projects/<id>.jpg  (add this screenshot later, optional)
   category : 'web'  = Websites     |  'ai' = AI & apps
   status   : 'live' = has a live link  |  'wip' = still in progress
   color    : the color of the placeholder thumbnail
   url      : live link (use  gallery: true  instead for VeriSight)
   featured : true makes the card wide (use for ONE main project)
   ========================================================= */
const PROJECTS = [
  {
    id: 'verisight',
    title: 'VeriSight AI',
    category: 'ai',
    status: 'wip',
    featured: true,
    color: '#2f6bff',
    description: 'An AI-content detector app that checks images, video, audio, text and documents. Currently in design and development. Tap to see progress screens.',
    stack: ['AI', 'UI/UX', 'Mobile app'],
    gallery: true
  },
  {
    id: 'lumea',
    title: 'LUMÉA Skincare',
    category: 'web',
    status: 'live',
    color: '#1f4b2f',
    description: 'A modern luxury skincare website with a clean and elegant shopping experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://lum-a-skincare.netlify.app'
  },
  {
    id: 'lumina',
    title: 'Lumina Hotel',
    category: 'web',
    status: 'live',
    color: '#8c6f4e',
    description: 'A luxury hotel website featuring elegant design, premium user experience and responsive layouts.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://luminaaah.netlify.app'
  },
  {
    id: 'pulsefit',
    title: 'Pulse Fit',
    category: 'web',
    status: 'live',
    color: '#7a8f0c',
    description: 'A premium fitness website with a bold, modern and energetic user experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://pulsefitlink.netlify.app'
  },
  {
    id: 'chronos',
    title: 'Chronos',
    category: 'web',
    status: 'live',
    color: '#5b6068',
    description: 'A luxury watch brand website with premium design, smooth animations and an elegant, responsive experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://chronoswhatch.netlify.app'
  },
  {
    id: 'bellavista',
    title: 'Bella Vista',
    category: 'web',
    status: 'live',
    color: '#a07d2c',
    description: 'A modern fine dining restaurant website with an elegant menu, online reservations and immersive visuals.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://bellavistal.netlify.app'
  },
  {
    id: 'autoelite',
    title: 'AutoElite',
    category: 'web',
    status: 'live',
    color: '#b3151f',
    description: 'A premium luxury car dealership website showcasing high-end vehicles with smooth animations and an immersive browsing experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://autoelitel.netlify.app'
  },
  {
    id: 'skyline',
    title: 'Skyline',
    category: 'web',
    status: 'live',
    color: '#2b59c3',
    description: 'A luxury private aviation experience with cinematic storytelling and modern UI design.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://skylineli.netlify.app'
  },
  {
    id: 'luxestate',
    title: 'LuxEstate',
    category: 'web',
    status: 'live',
    color: '#2d6a4f',
    description: 'A modern luxury real estate website showcasing premium properties with elegant UI and smooth animations.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://luxestateweb.netlify.app'
  },
  {
    id: 'auren',
    title: 'AUREN Luxury Fashion',
    category: 'web',
    status: 'live',
    color: '#9c7a45',
    description: 'A premium fashion landing page with elegant animations, luxury branding and a modern shopping experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://aurenwebb.netlify.app'
  }
];


/* =========================================================
   2. VERISIGHT GALLERY IMAGES  (edit file names + captions)
   ========================================================= */
const shots = [
  { src: 'verisight image view 2.png', caption: 'VeriSight landing page, dark view' },
  { src: 'verisight image view.png',   caption: 'VeriSight landing page, light view' },
  { src: 'signin.png',                 caption: 'VeriSight sign in page' }
];


/* =========================================================
   Small helpers
   ========================================================= */
const $  = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* =========================================================
   3. THEME, MOBILE MENU, ACTIVE LINK, REVEAL
   ========================================================= */

// ----- Light / dark theme (remembered between visits) -----
const root = document.documentElement;
const themeBtn = $('#themeToggle');

function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.innerHTML = theme === 'dark'
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
  try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
}
setTheme(root.dataset.theme || 'light');
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));


// ----- Mobile menu (hamburger) -----
const nav = $('#nav');
const menuBtn = $('#menuToggle');
const MOBILE_BREAKPOINT = 860;   // keep in sync with the @media (max-width: 860px) in style.css

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.classList.toggle('active', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('no-scroll', open);
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > MOBILE_BREAKPOINT) setMenu(false); });

// Close the menu if you tap outside it
document.addEventListener('click', (e) => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
});


// ----- Header line on scroll + highlight the current section in the nav -----
const header = $('#header');
const navLinks = $$('.nav a');
const sectionEls = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
  const y = window.scrollY + 140;
  let current = null;
  sectionEls.forEach((sec) => { if (sec.offsetTop <= y) current = sec; });
  navLinks.forEach((a) => a.classList.toggle('active', !!current && a.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();


// ----- Reveal on scroll -----
const revealEls = $$('[data-reveal]');
if ('IntersectionObserver' in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

$('#year').textContent = new Date().getFullYear();


/* =========================================================
   4. PROJECT CARDS + FILTERS
   ========================================================= */
const grid = $('#projects');
const categoryLabel = { web: 'Website', ai: 'AI & app' };

function projectCard(p, index) {
  const number = String(index + 1).padStart(2, '0');
  const statusText = p.status === 'live' ? 'Live' : 'In progress';

  const action = p.gallery
    ? `<button class="link" data-gallery>View progress <span aria-hidden="true">→</span></button>`
    : `<a class="link" href="${p.url}" target="_blank" rel="noopener">Live demo <span aria-hidden="true">↗</span></a>`;

  return `
    <article class="project${p.featured ? ' featured' : ''}" style="--c:${p.color}" data-category="${p.category}">
      <div class="thumb">
        <span class="thumb-name">${p.title}</span>
        <img src="projects/${p.id}.jpg" alt="${p.title} preview" loading="lazy" onerror="this.remove()">
        <span class="num">${number}</span>
        <span class="status ${p.status}">${statusText}</span>
      </div>
      <div class="p-body">
        <p class="cat">${categoryLabel[p.category]}</p>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <ul class="chips">${p.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
        <div class="p-actions">${action}</div>
      </div>
    </article>`;
}

function renderProjects(filter = 'all') {
  const list = PROJECTS
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => filter === 'all' || p.category === filter);

  grid.innerHTML = list.map(({ p, i }) => projectCard(p, i)).join('');
}

// counts on the filter buttons + hero stat
$('#countAll').textContent = PROJECTS.length;
$('#countWeb').textContent = PROJECTS.filter((p) => p.category === 'web').length;
$('#countAi').textContent  = PROJECTS.filter((p) => p.category === 'ai').length;
$('[data-live-count]').textContent = PROJECTS.filter((p) => p.status === 'live').length;

$$('#filters .chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    $$('#filters .chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderProjects(chip.dataset.filter);
  });
});

renderProjects();


/* =========================================================
   5. GALLERY (VeriSight lightbox)
   ========================================================= */
const gallery = $('#gallery');
const galleryImg = $('#galleryImg');
let current = 0;

function showShot(i) {
  current = (i + shots.length) % shots.length;
  galleryImg.src = shots[current].src;
  galleryImg.alt = shots[current].caption;
  $('#galleryCaption').textContent = shots[current].caption;
  $('#galleryCount').textContent = (current + 1) + ' / ' + shots.length;
}
function openGallery() {
  showShot(0);
  gallery.classList.add('open');
  gallery.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}
function closeGallery() {
  gallery.classList.remove('open');
  gallery.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

// The cards are created by JavaScript, so listen on the grid
grid.addEventListener('click', (e) => {
  if (e.target.closest('[data-gallery]')) openGallery();
});
$('#galleryClose').addEventListener('click', closeGallery);
$('#galleryPrev').addEventListener('click', () => showShot(current - 1));
$('#galleryNext').addEventListener('click', () => showShot(current + 1));
gallery.addEventListener('click', (e) => { if (e.target === gallery) closeGallery(); });
document.addEventListener('keydown', (e) => {
  if (!gallery.classList.contains('open')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') showShot(current - 1);
  if (e.key === 'ArrowRight') showShot(current + 1);
});


/* =========================================================
   6. EMAILJS CONTACT FORM
   ========================================================= */
if (window.emailjs) {

  emailjs.init({ publicKey: 'McSCZPxdjgM0ztV7M' });

  const contactForm = $('#contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = this.querySelector("button[type='submit']");
      const originalText = btn.innerHTML;

      btn.innerHTML = 'Sending...';
      btn.disabled = true;

      emailjs.sendForm('service_oo5yoid', 'template_vciom2o', this)
        .then(() => {
          btn.innerHTML = 'Message sent ✅';
          this.reset();
          setTimeout(() => { btn.innerHTML = originalText; btn.disabled = false; }, 2500);
        })
        .catch((error) => {
          console.error('EmailJS Error:', error);
          alert('Failed to send message.\n\nCheck the browser console (F12) for the exact error.');
          btn.innerHTML = originalText;
          btn.disabled = false;
        });
    });
  }
}