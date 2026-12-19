# Daniel's Portfolio

A modern, editorial-style portfolio built with plain HTML, CSS and JavaScript.
Light theme by default, with a dark mode toggle. Fully responsive with a working mobile menu.

## Files

```
portt-main/
├── index.html       page content (hero, about, services, contact)
├── style.css        all design (colors and fonts are at the top)
├── app.js           project list, theme, menu, gallery, contact form
├── MY IMAGE.jpeg    your portrait (used in the header and hero)
├── verisight image view 2.png, verisight image view.png, signin.png
└── projects/        (new, optional) project screenshots: auren.jpg, lumea.jpg ...
```

To update your site, replace `index.html`, `style.css`, `app.js` and `README.md` with these new versions.

## Add a new project (the main thing you will do)

Open `app.js` and copy one block inside the `PROJECTS` list. Paste it at the top and change the values:

```js
{
  id: 'myproject',            // short name, no spaces
  title: 'My Project',
  category: 'web',            // 'web' or 'ai'
  status: 'live',             // 'live' or 'wip'
  color: '#2d6a4f',           // placeholder thumbnail color
  description: 'One or two sentences about the project.',
  stack: ['HTML', 'CSS', 'JavaScript'],
  url: 'https://your-project.netlify.app'
},
```

Do not forget the comma after each block. Project numbers, filter counts and the "Live projects" number in the hero update by themselves.

## Add project screenshots (optional but recommended)

1. Create a folder called `projects` next to `index.html`.
2. Save a screenshot of each project as `projects/<id>.jpg` using the project's `id`, for example `projects/auren.jpg`, `projects/lumea.jpg`, `projects/chronos.jpg`.
3. Best size is about 1280 x 800. Until a screenshot exists, a colored panel with the project name is shown.

## Change colors and fonts

Open `style.css`. Everything is controlled in section 1:

```css
--bg:      #f1efe9;   /* page background */
--ink:     #121211;   /* text and dark buttons */
--accent:  #e8431a;   /* orange-red accent */
```

The dark mode colors are right below, under `[data-theme="dark"]`.

## Other quick edits

- **Use your other photo:** in `index.html`, change `MY IMAGE.jpeg` to `new image.jpeg` (it appears in the header and in the hero).
- **VeriSight gallery:** edit the `shots` list in `app.js` (file names and captions).
- **Skills:** edit the list in the About section of `index.html`. The pips use `l1` (learning), `l2` (intermediate) and `l3` (advanced).
- **Contact form:** it still uses your EmailJS keys at the bottom of `app.js`. If you ever change your EmailJS account, update them there.

## Notes

- The mobile menu switches on at 860px wide. The number is in `style.css` (`@media (max-width: 860px)`) and in `app.js` (`MOBILE_BREAKPOINT`). Change both together.
- Animations are light: a soft fade-up as sections appear and small hover effects. Visitors with "reduce motion" turned on get none.
- Test locally with the VS Code Live Server extension.