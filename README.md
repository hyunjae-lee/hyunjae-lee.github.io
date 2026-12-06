# hyunjae-lee.github.io

Personal resume & portfolio — a minimal static site built with **Astro + Tailwind CSS**,
deployed to GitHub Pages.

**Live:** <https://hyunjae-lee.github.io>

## Requirements

- **Node.js 18.20+ / 20.3+ / 22+** (LTS recommended)
- npm (bundled with Node)

## Local development

```bash
npm install      # first time only
npm run dev      # http://localhost:4321
```

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build locally |

## Structure

```text
src/
├─ config.ts              # ← edit here: name, links, and the whole resume
├─ layouts/BaseLayout.astro
├─ components/            # Header, Footer, ThemeToggle, ProjectCard
├─ pages/
│  ├─ index.astro         # the resume (Home)
│  ├─ 404.astro
│  ├─ projects/           # list + [slug] detail, generated from content
│  └─ blog/               # post list (all languages) + [slug] detail per language
├─ content/
│  ├─ projects/           # one Markdown file per project (English)
│  ├─ projects-ko/        # Korean translations, matching slugs
│  └─ blog/               # blog posts; frontmatter lang: ko|en decides /ko/blog/ vs /blog/
└─ styles/global.css      # Tailwind, dark mode, and print styles
public/                   # favicon, og.png, robots.txt, project diagrams
diagrams/                 # diagram sources — see "Project diagrams"
scripts/gen-og.mjs        # regenerate the social share image
```

## Editing content

- **Resume** (summary, experience, education, skills, certifications, languages,
  honors, publications) → [`src/config.ts`](src/config.ts), in the `resume` object.
- **Name, links, nav** → also `src/config.ts`.

## Adding a project

Each project is a Markdown file in `src/content/projects/`.

1. Copy [`_template.md`](src/content/projects/_template.md) to `my-project.md`.
2. Fill in the frontmatter and body.
3. Set `draft: false` to publish; `featured: true` also surfaces it on the home page.

Projects are sorted by **`date`, newest first** — give a project the most recent date
to keep it at the top.

## Print / PDF

The home page has a print stylesheet: **Cmd/Ctrl + P → Save as PDF** produces a clean,
light-themed resume with the site chrome removed.

## Project diagrams

Project diagrams are generated, not hand-drawn, so the Korean and English versions never drift apart.

```bash
npm run diagrams            # all diagrams
node diagrams/build.mjs cert   # only names containing "cert"
```

Each diagram is one fixed-size SVG canvas rendered with headless Chrome into an optimized PNG plus a
vector PDF in `public/projects/`.

| File | Diagrams |
| --- | --- |
| [`diagrams/cert.mjs`](diagrams/cert.mjs) | SSL Manager: architecture, weekly cycle, HTTP-01 vs DNS-01 |
| [`diagrams/safeweb.mjs`](diagrams/safeweb.mjs) | SafeWeb: request-to-closure flow, AI report-polishing boundary |
| [`diagrams/build.mjs`](diagrams/build.mjs) | renders and optimizes the output |

Copy for both languages sits side by side in the `T` object at the top of each module; layout is
shared. Keep diagrams public-safe: no hostnames, IPs, counts, or names. Requires Chrome installed
locally.

## Resume PDFs

`npm run resume` regenerates the one-page Korean and English PDFs in `public/resume/` from
[`scripts/gen-resume.mjs`](scripts/gen-resume.mjs). The PDF copy is a condensed version of the resume
in `src/config.ts` — update both, then re-run. The script fails if either PDF spills past one page.

## Social share image

`public/og.png` is used for link previews. To regenerate after changing text:

```bash
node scripts/gen-og.mjs
```

## Dark mode

Toggle in the header; the choice is saved to `localStorage`, and first visit follows the
OS setting (`prefers-color-scheme`). Printing always uses the light theme.

## Deployment (GitHub Pages)

Pushing to `main` triggers GitHub Actions to build and deploy automatically
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). Pages **Source** is set
to **GitHub Actions**.
