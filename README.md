# S Square Studio Portfolio

A portfolio website for **Sumanan**, a video editor and colorist. It presents selected work, services, client reviews, and contact options in one place. An admin dashboard, backed by Supabase, lets the studio add and remove projects and manage reviews without editing the page source.

## Overview

The site is built to turn examples of creative work into client enquiries:

1. The hero introduces the studio and links visitors to the work.
2. The About section explains Sumanan's experience and creative focus.
3. Projects are grouped by category. Visitors can open a category, browse its projects, and open a project's video.
4. Services and editing software show what the studio offers and how it works.
5. Approved client reviews build trust. Submitted reviews stay pending until an administrator approves them.
6. WhatsApp, email, and social links give visitors a direct way to get in touch.

## UI overview

The public site uses a black background, white text, gold accents, and large photography for a cinematic portfolio feel. Its sections guide visitors from the introduction to examples of work and then to contact:

- **Navigation:** Desktop links, with a menu button on smaller screens, link to About, Services, Portfolio, Reviews, and Contact.
- **Hero:** Full-width visual introduction with actions to view work and start a project, plus social links. A showreel URL has not been provided, so the hero currently links to the Portfolio section instead.
- **About:** Short biography and experience, project, and client statistics.
- **Portfolio:** Category cards lead to a category-specific carousel. Selecting a project opens its video URL.
- **Software and Services:** Shows the creative tools used and example service categories.
- **Reviews:** Displays client feedback and opens a modal form for submitting a review.
- **Contact footer:** Presents WhatsApp, email, and location details.

The content adapts to smaller screens. A floating WhatsApp contact button is also available on mobile.

The `/login` page signs administrators in with Supabase Auth. The `/admin` dashboard provides project upload and deletion controls, and lets administrators approve, hide, or delete reviews.

## Features

**Public site**

- Responsive, dark-themed layout for desktop and mobile
- Project gallery organised by category, with thumbnails and video links
- Client review submission and display
- New reviews remain pending until approved in the admin dashboard
- Contact and social links, including WhatsApp
- Review submission displays a clear pending-approval message or an error if it fails

**Admin dashboard**

- Sign in with Supabase Auth at `/login`
- Upload projects with a title, category, thumbnail, and either a video URL or a video file
- Delete projects
- Approve, hide, or delete client reviews

## Tech stack

- [Next.js](https://nextjs.org/) App Router with React and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) and CSS Modules
- [Supabase](https://supabase.com/) for PostgreSQL data, authentication, and media storage
- [lucide-react](https://lucide.dev/) and [react-icons](https://react-icons.github.io/react-icons/) for icons
- Framer Motion and ReactPlayer are used by the reusable `VideoModal` component. The public portfolio currently opens each project's video URL on click instead of embedding this modal.

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) and npm
- A Supabase project for database-backed projects, reviews, uploads, and admin sign-in

### Install and run

From the project directory:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site can render without Supabase credentials, but database-backed content, reviews, uploads, and admin sign-in require a configured Supabase project.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com/).
2. Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. For a new Supabase database, open the **SQL Editor** and run [`supabase-setup.sql`](./supabase-setup.sql) once. It creates:
   - The `projects` and `reviews` tables
   - The `portfolio-thumbnails` storage bucket
   - The access policies used by the app
4. If the database already exists, run [`supabase-review-moderation.sql`](./supabase-review-moderation.sql) once to make new reviews pending and let authenticated administrators see pending reviews.
5. In Supabase Authentication settings, disable public sign-ups. The app has no sign-up page, but this external setting is needed to prevent public accounts from obtaining authenticated access.
6. Create the studio's administrator account manually in Supabase Authentication. Sign in at `/login`; the dashboard is at `/admin`.

> Only the anon key belongs in the frontend. Never commit the service-role key or other secrets to the repository.
>
> `.env.local` is ignored by `.gitignore` and must not be committed.

## Project structure

```text
app/
  page.tsx                 Public portfolio page
  page.module.css          Portfolio styles
  layout.tsx               Shared layout and metadata
  login/                   Supabase admin sign-in
  admin/                   Project and review management
components/                Reusable UI components
public/                    Images and other static assets
utils/supabase/client.ts    Supabase client
supabase-setup.sql         Database, storage, and access policies
supabase-review-moderation.sql  Existing-database review moderation migration
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site |
| `npm run lint` | Run ESLint |

## Deployment

The Next.js configuration uses static export, so the generated site can be hosted on a static host. The included GitHub Actions workflow deploys to GitHub Pages and sets the repository base path for that deployment.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as GitHub Actions secrets before building and deploying. Disable public sign-ups in the Supabase project settings; this cannot be changed by the website code.

## Notes

- Reviews submitted through the public form remain pending and are only shown after approval. An administrator must approve pending reviews in `/admin`.
- Project videos open from their supplied URL when a visitor selects them. For large videos, hosting them on a service such as Vimeo, YouTube, or Cloudflare Stream is usually faster than uploading them to Supabase.

## Ownership

This project was built for S Square Studio. Branding, portfolio videos, and photography belong to their respective owners and may not be reused without permission.
