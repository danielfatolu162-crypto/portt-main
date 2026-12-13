# Charles | Personal Portfolio

A modern, responsive personal portfolio website with a dark, futuristic glassmorphism design. It showcases my skills, services and projects as a Computer Engineering student, frontend developer and AI builder.

---

## Features

- Dark glassmorphism design with blue and cyan accents
- Fully responsive (desktop, tablet and mobile)
- Slide-in mobile navigation menu
- Sections: Home, About, Skills, Services, Projects, Contact
- Working contact form powered by EmailJS
- Social links (GitHub, LinkedIn, WhatsApp, X)
- Smooth scrolling and hover animations
- Accessible: keyboard focus styles, labelled icons, reduced-motion support

---

## Built With

- **HTML5**
- **CSS3** (CSS variables, Grid, Flexbox)
- **JavaScript** (menu toggle and contact form)
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/): Sora and Manrope
- [EmailJS](https://www.emailjs.com/) for the contact form

---

## Project Structure

```
portfolio/
├── index.html      # Page structure and content
├── style.css       # All styling (colours and sizes are variables at the top)
├── app.js          # Mobile menu and contact form logic
├── MY IMAGE.jpeg   # Profile photo
└── README.md
```

---

## Getting Started

1. **Download or clone** the project:
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. **Open the folder** in VS Code.
3. **Run it** by opening `index.html` in your browser, or use the **Live Server** extension for automatic refresh while you edit.

No build tools or installs are needed.

---

## Customising

### Change the colours
Open `style.css` and edit the variables in the **DESIGN TOKENS** section at the top:

```css
:root{
    --primary:#3B82F6;
    --secondary:#22D3EE;
    --background:#04060F;
}
```

### Change the content
Edit `index.html`. Each section is marked with a comment such as `<!-- ===== SKILLS ===== -->`.

### Set up the contact form (EmailJS)
1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Add an email service and an email template.
3. Copy your **Public Key**, **Service ID** and **Template ID** into `app.js`.
4. The form fields use these names, so use them in your template: `from_name`, `from_email`, `subject`, `message`.

---

## Sections

| Section  | What it shows                                  |
|----------|------------------------------------------------|
| Home     | Introduction, role and call-to-action buttons  |
| About    | Short bio, education, specialization and goal  |
| Skills   | HTML5, CSS3, JavaScript, Python, Node.js, PostgreSQL, Git and more |
| Services | Web development, responsive design, AI solutions |
| Projects | VeriSight AI, Student Information System, this portfolio |
| Contact  | Contact details, social links and message form |

---

## Featured Projects

- **VeriSight AI** (in development): AI-powered platform for detecting AI-generated images, videos, text and audio.
- **Student Information System** (academic): desktop app for managing student records, built with Python, Tkinter and SQLite.
- **Personal Portfolio** (current): this website.

---

## Deployment

The site is static, so it can be hosted for free on:

- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)

Tip: rename `MY IMAGE.jpeg` to `my-image.jpeg` (and update the `src` in `index.html`) to avoid problems with spaces in file names on some hosts.

---

## Contact

- **Email:** danielfatolu162@gmail.com
- **Phone:** +234 706 165 2280
- **LinkedIn:** [linkedin.com/in/daniel-fatolu-52026a311](https://linkedin.com/in/daniel-fatolu-52026a311)
- **X:** [@danielrffg](https://x.com/danielrffg)
- **Location:** Bells University of Technology, Ota, Ogun State, Nigeria

---

## License

This project is open for learning and inspiration. Please don't copy it as your own personal portfolio without permission.

© 2026 Charles. All rights reserved.
