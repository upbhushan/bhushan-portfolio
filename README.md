# Bhushan Uparikar | Portfolio

My personal website. I'm a Software Development Engineer at IndiaMART, and I build LLM agents and the backend systems behind them. The site covers my experience, projects and how I approach engineering problems.

![Home page in dark theme](docs/home-dark.png)

## Highlights

- **Agent trace:** the home page replays three simplified chatbot turns: refining a photo search, merging rapid messages, and falling back when a search fails.
- **Case studies:** six projects from my work, each with a flow diagram, the problem, my contribution, the challenges and the outcome.
- **Dark and light themes:** follows your system setting and remembers your choice.
- **Responsive:** works from small phones to wide desktops.
- **Accessible:** keyboard navigation, labelled controls and reduced-motion support.
- **Fast:** every page is static, and animations use CSS instead of a JavaScript library.

| Case study | Light theme |
| --- | --- |
| ![PhotoSearch case study](docs/case-study.png) | ![Home page in light theme](docs/home-light.png) |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Font and icons | Geist Mono, Lucide |

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/upbhushan/bhushan-portfolio.git
cd bhushan-portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |
| `npm run typecheck` | Checks types |

## Project structure

```text
app/            Page, layout, theme, SEO files and social preview image
components/     Page sections, project cards and shared UI
lib/content.ts  All text, links and project details
public/         Resume
docs/           Screenshots for this README
```

To change what the site says, edit `lib/content.ts`. Theme colors are at the top of `app/globals.css`.

## Deployment

The site deploys to Vercel without extra settings. On other hosts, set `NEXT_PUBLIC_SITE_URL` to the site's address before building, so that link previews and the sitemap use the right URL.

## Contact

[LinkedIn](https://www.linkedin.com/in/bhushan-uparikar217) · [GitHub](https://github.com/upbhushan) · [upbhushan217@gmail.com](mailto:upbhushan217@gmail.com)
