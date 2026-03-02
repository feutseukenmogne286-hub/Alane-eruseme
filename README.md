# Online Resume + Portfolio (Next.js + Tailwind)

A modern, responsive one-page resume and portfolio site built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- Sticky navbar with smooth-scrolling anchors
- One-page sections: Hero, About, Skills, Featured Projects, Experience, Education, Certifications, Contact
- Data-driven content model in `data/resume.ts`
- Dynamic project pages at `/projects/[slug]`
- Long-form case study rendering when `caseStudy` exists
- Basic SEO metadata (title, description, Open Graph)

## Project Structure

- `app/page.tsx` — one-page portfolio layout
- `app/projects/[slug]/page.tsx` — dynamic project details + case study
- `components/Section.tsx` — reusable section wrapper
- `components/ProjectCard.tsx` — project card UI
- `components/TagList.tsx` — simple tag chips
- `data/resume.ts` — all editable resume + portfolio content
- `public/files/Alane-Resume.pdf` — downloadable resume placeholder

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open <http://localhost:3000>.

## Production

```bash
npm run build
npm run start
```
