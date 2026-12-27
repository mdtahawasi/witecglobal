# WITEC

**Wasi Infratech Engineering & Construction**

Live site: [https://witecglobal.com/](https://witecglobal.com/)

## Overview

WITEC provides BIM modelling and engineering consultancy for the architecture, engineering and construction (AEC) industry. This website presents the company's services, projects, technology and contact information through two distinct divisions: **BIM & Engineering** and **Construction**.

The site includes an interactive 3D BIM viewer with discipline-based element inspection, multilingual content, light and dark themes, and division-specific page metadata.

## Tech stack

- **React 18 and TypeScript** — application UI and typed source code.
- **Vite** — development server and production bundling.
- **Tailwind CSS 3 and shadcn/ui** — styling and accessible UI primitives.
- **React Router** — client-side page navigation.
- **Lovable Cloud (Supabase)** — backend integration using the Supabase JavaScript client and Edge Functions.
- **React Three Fiber, Drei and Three.js** — interactive 3D BIM viewer.
- **Framer Motion** — UI animation and transitions.
- **React Helmet Async** — page metadata and structured data.
- **Vitest and Testing Library** — automated tests.

## Run locally

Install [Bun](https://bun.sh/), clone this repository, and open a terminal in the repository root.

```sh
bun install
bun run dev
```

The Vite development server uses port **8080**. Open `http://localhost:8080` in your browser.

Create a production build:

```sh
bun run build
```

The production output is written to `dist/`. Preview that output locally with:

```sh
bun run preview
```

Run the automated tests with:

```sh
bun run test
```

## Environment variables

Configure the following variables in your local `.env` file or your deployment environment. Obtain the appropriate settings from the project owner; no values are included here.

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

**Do not commit `.env` or any private credentials.** Keep local environment files untracked and verify that they are excluded before staging changes. Variables prefixed with `VITE_` are exposed to the browser, so never use them for service-role keys, database passwords or other secrets. Server-side secrets belong in the backend's secret settings, not frontend source files.

## Project structure

```text
src/
  App.tsx                 Application providers and routes
  main.tsx                React entry point
  assets/                 Images, branding and other imported media
  components/             Shared UI and interactive features
    bim/                  BIM geometry, metadata and scene components
    ui/                   shadcn/ui primitives
  config/                 Company facts, navigation, SEO and service FAQs
  contexts/               Division, language and theme state
  data/                   Division-specific content
  hooks/                  Shared interaction and navigation hooks
  i18n/                   Translations
  integrations/supabase/  Generated backend client and types
  lib/                    Shared helpers and image utilities
  pages/                  Site pages
    bim/                  BIM division page exports
    construction/         Construction-specific pages
  routes/                 Division-aware route selection
  test/                   Test setup and shared tests
public/                   Static assets, sitemap.xml and robots.txt
supabase/functions/       Backend Edge Functions
index.html                HTML entry point and fallback metadata
vite.config.ts            Vite configuration
vercel.json               SPA rewrite configuration
```

BIM and Construction content is separated through division-aware routing. Shared components provide consistent navigation and presentation without mixing the two divisions' service and project content.

## Deployment

This is a Vite single-page application. For a static host, install dependencies with `bun install`, build with `bun run build`, and serve the resulting `dist/` directory. Configure the frontend environment variables before building.

The existing `vercel.json` rewrites incoming paths to `/index.html` so client-side routes work when opened directly. Other static hosts need an equivalent SPA fallback. Backend Edge Functions are deployed separately through Lovable Cloud; they are not part of the static `dist/` output.

The project can also be published through Lovable. Production site: [https://witecglobal.com/](https://witecglobal.com/).
