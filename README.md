# Arpit Kamboj

This React and Vite portfolio combines a hand-drawn portrait, pixel art and a wireframe illustration. The **Remix me!** button prints the next portrait across a canvas in staggered strips. The artwork reacts to pointer movement, and each project opens a short case study.

## Run locally

Use Node.js 24 with npm. In the extracted `arpit-portfolio` folder, run

```sh
npm install
npm run dev
```

Open the **Local** address shown in the terminal. Use Ctrl+C to stop. For a fresh installation matching the lockfile, use `npm ci` in place of `npm install`.

## Personalise the site

- Edit your email, links, availability, projects and skills in `src/profile.js`. Update the contact invitation there if your availability changes.
- Edit the headline, biography and education in `src/App.jsx`. Update the page title, metadata and fallback contact address in `index.html` if needed.
- Replace `public/Arpit-Kamboj-Resume.pdf` to change the résumé download. The included PDF omits the phone number.
- The three illustrated portraits are square WebP files in `public/art`. The photo in About is `arpit.webp`. Project covers are illustrations arranged in a two-by-two grid in `projects.webp`. Set their positions in the project list.
- Adjust colours and typography in `src/styles.css`, motion in `src/animation.css` and breakpoints in `src/responsive.css`.
- The header animation button saves your preference on this device. On first visit the site respects the system's reduced-motion setting. Use the Tab key for navigation and Escape to close a case study or the mobile menu.

## Preview a production build

```sh
npm run build
npm run preview
```

Vite builds the site into `dist/`. Serve that folder with a static web host if you decide to publish. Review the résumé, public email, project details and availability first. Set the social preview image in `index.html` to a full URL on your own domain for link previews.

The site bundles its images and fonts locally. Email links open the visitor’s mail app. Clipboard access works on localhost and HTTPS, with manual text selection as a fallback. There are no tracking scripts, API keys or backend services.

## Credits

The portrait artwork was created from Arpit’s supplied photographs. The illustrations represent the projects. The fonts are Inter, Anton, IBM Plex Mono and Caveat, distributed by Fontsource under the SIL Open Font License. Interface icons come from Lucide. Technology logos come from Simple Icons and belong to their respective owners.
