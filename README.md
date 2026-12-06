# Babatunde Abidemi Akinbami — Engineering Portfolio

A production-quality personal engineering portfolio for **Babatunde Abidemi Akinbami** (*Full-Stack Developer | Applied AI & Software Engineer | AutoCAD Technical Draughtsman*), built with Next.js App Router, strict TypeScript, Tailwind CSS, React Hook Form, and Zod.

## Architecture & Key Features

- **Editorial Engineering Design System**: Light (`#F5F7FA` / `#FFFFFF`) and Dark (`#101B2D` / `#18212F`) themes with `#3898EC` electric blue accents, `Space Grotesk` headings, `Inter` body typography, and `JetBrains Mono` technical metadata.
- **Structured Content Layer (`src/data/`)**: All profile details, skills, projects, experience, education, CAD drawing slots, architecture diagrams, and technical articles are cleanly separated from UI components for effortless updates.
- **Dedicated Project Case Studies (`/projects/[slug]`)**: Full breakdowns for **FocusTellisense AI**, **Focus Telehealth AI**, **ProjiVue**, **AutoSettle AI**, and **Document Intelligence Platform**, clearly distinguishing implemented features from planned roadmap items, plus expandable entries for **FollowBridge AI** and **SafePoint**.
- **Interactive Engineering & Architecture Section (`#architecture`)**: Clickable RAG pipeline (`Document Upload → ... → LLM → Response`) and Full-Stack request lifecycle diagrams.
- **Technical Draughtsmanship & CAD Design Showcase (`#cad`)**: Blueprint-inspired drawing board with category filtering, full-size lightbox support, and authentic asset slots ready for supplied CAD drawings, plus direct link to [`https://higracearch.onrender.com`](https://higracearch.onrender.com).
- **Technical Insights (`/insights` & `/insights/[slug]`)**: Filterable technical writing with syntax-styled code blocks and structured diagrams.
- **ATS Resume (`/resume` & PDF Download)**: Online printable resume synchronized with `src/data/` plus a downloadable PDF at `public/resume/Babatunde-Abidemi-Akinbami-Resume.pdf`.
- **Validated Contact API (`/api/contact`)**: React Hook Form + Zod schema validation, honeypot spam protection, and Resend email integration (returns transparent HTTP `503` guidance if `RESEND_API_KEY` is not yet configured).
- **SEO & Accessibility**: Canonical metadata, `sitemap.xml`, `robots.txt`, dynamic Open Graph image (`src/app/opengraph-image.tsx`), `Person` / `WebSite` / `SoftwareSourceCode` / `Article` JSON-LD, keyboard navigation, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL (used in metadata, sitemap, robots.txt, JSON-LD). |
| `RESEND_API_KEY` | For contact form | API key from [Resend](https://resend.com) used by `POST /api/contact`. |
| `CONTACT_TO_EMAIL` | Optional | Recipient email address (defaults to `akinbamiabidemi1@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address in Resend. |

## Customizing Content & Assets

- **Profile, Availability Badge & Links**: Edit `src/data/profile.ts` (including optional `xUrl`, `phone.enabled`, and `avatar.imageSrc`).
- **Profile Photo**: Place a real portrait image at `public/images/profile.jpg` and set `avatar.imageSrc: "/images/profile.jpg"` in `src/data/profile.ts`.
- **CAD & Architectural Drawings**: Place real drawing exports inside `public/images/cad/` and update `cadGalleryItems` (`imageSrc`, `fullSizeSrc`, `status: "Supplied"`) in `src/data/cad.ts`.
- **Projects & Repo/Demo URLs**: Update `src/data/projects.ts`.
- **Experience, Training & Education**: Verified employment history lives in `src/data/experience.ts`, Learn2Earn NG software engineering training lives separately in `src/data/training.ts` under **Professional Development & Technical Training**, and academic/certification entries live in `src/data/education.ts`.
- **Custom Resume PDF**: Replace `public/resume/Babatunde-Abidemi-Akinbami-Resume.pdf` or regenerate the verified baseline PDF via `node scripts/generate-resume-pdf.mjs`.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Project Environment Variables.
4. Deploy—Next.js App Router, `/api/contact`, `sitemap.xml`, `robots.txt`, and `opengraph-image` will build automatically.
