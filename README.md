# Simple Next.js Developer Portfolio

A beginner-friendly, four-page portfolio built with **Next.js App Router**, JavaScript, and plain CSS.

## Pages

- `/` — Home
- `/about` — About, skills, experience, and education
- `/portfolio` — Project showcase
- `/resume` — Resume summary and PDF download link

## Requirements

- Node.js 18.18 or newer (Node.js 20 LTS recommended)
- npm

## Run locally

1. Extract the ZIP file.
2. Open the extracted `nextjs-simple-portfolio` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000

## Where to edit your content

- `data/site.js` — Name, role, short introduction, email, social links, skills, experience, and education.
- `data/projects.js` — Portfolio project cards.
- `app/page.js` — Home page content and layout.
- `app/about/page.js` — About page.
- `app/portfolio/page.js` — Portfolio page.
- `app/resume/page.js` — Resume page.
- `components/Navbar.js` — Navigation links and brand.
- `components/Footer.js` — Footer content.
- `app/globals.css` — All colors, typography, spacing, and responsive styles.
- `public/images/` — Add your own project screenshots and profile image.

## Add your own images

Put image files in `public/images/`. Then reference them from your code like:

```jsx
<img src="/images/my-project.jpg" alt="My project" />
```

For a production site, Next.js `Image` is also a good option.

## Add your PDF resume

Place your PDF file in the `public` folder and name it `resume.pdf`. The Resume page already links to `/resume.pdf`.

## Personalize before publishing

1. Update the sample name and profile details in `data/site.js`.
2. Replace the sample projects in `data/projects.js`.
3. Add your own screenshots to `public/images/`.
4. Add `public/resume.pdf`.
5. Test all pages and links before deploying.

This project intentionally has no database or admin panel. Edit the JavaScript data files directly to update portfolio content.
