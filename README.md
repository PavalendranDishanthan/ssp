# S Square Studio – Portfolio Website

A modern and responsive portfolio website developed for **S Square Studio**, showcasing the creative work and services of Sumanan, a professional video editor and colorist.

The website allows visitors to explore completed projects, learn about available services, read client reviews, and contact the studio. It also includes an admin dashboard that allows the studio to manage portfolio projects and client reviews without modifying the source code.

## 🌐 Live Demo

- **Live Website:** https://studiosqare.vercel.app
- **GitHub Repository:** https://github.com/PavalendranDishanthan/ssp

## 📌 Project Overview

S Square Studio is designed to present creative video editing and color grading work through a professional online portfolio.

The website includes the following sections:

- **Home:** Introduces the studio with a cinematic hero section and navigation to the portfolio.
- **About:** Provides information about the editor, experience, and creative background.
- **Portfolio:** Displays creative projects organised into different categories.
- **Services:** Highlights the editing and creative services offered by the studio.
- **Software:** Showcases the professional tools used in the editing workflow.
- **Client Reviews:** Displays approved customer feedback and allows visitors to submit reviews.
- **Contact:** Provides direct contact options through WhatsApp, email, and social media.

## ✨ Key Features

### Public Website

- Fully responsive design for desktop and mobile devices.
- Modern dark-themed interface with gold accents.
- Portfolio gallery organised by project categories.
- Project thumbnails with video links.
- Client review submission system.
- Review approval system to maintain content quality.
- WhatsApp, email, and social media integration.
- Mobile-friendly navigation and floating WhatsApp contact button.

### Admin Dashboard

- Secure administrator login using Supabase Authentication.
- Upload new portfolio projects.
- Add project titles, categories, thumbnails, and video links.
- Support for video URLs and video file uploads.
- Delete existing portfolio projects.
- Approve, hide, and delete submitted client reviews.
- Manage portfolio content without editing the source code.

## 🛠️ Technologies Used

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| Next.js          | Frontend framework            |
| React            | User interface development    |
| TypeScript       | Type-safe development         |
| Tailwind CSS     | Styling and responsive design |
| CSS Modules      | Component-level styling       |
| Supabase         | Database and backend services |
| PostgreSQL       | Database management           |
| Supabase Auth    | Administrator authentication  |
| Supabase Storage | Media and thumbnail storage   |
| Lucide React     | Icons                         |
| React Icons      | Additional icons              |
| Framer Motion    | UI animations                 |
| React Player     | Video playback component      |

## 📂 Project Structure

```text
ssp/
│
├── app/
│   ├── page.tsx
│   ├── page.module.css
│   ├── layout.tsx
│   ├── login/
│   └── admin/
│
├── components/
│   └── Reusable UI components
│
├── public/
│   └── Images and static assets
│
├── utils/
│   └── supabase/
│       └── client.ts
│
├── supabase-setup.sql
├── supabase-review-moderation.sql
├── package.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- A Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/PavalendranDishanthan/ssp.git
```

### 2. Navigate to the Project Directory

```bash
cd ssp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Configure Supabase

1. Create a new project in [Supabase](https://supabase.com/).
2. Open the SQL Editor.
3. Run the `supabase-setup.sql` script to create the required database tables, storage bucket, and access policies.
4. If using an existing database, run `supabase-review-moderation.sql` to configure review moderation.
5. Disable public sign-ups in Supabase Authentication settings.
6. Create the administrator account manually through Supabase Authentication.

### 6. Run the Development Server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

## 📜 Available Scripts

| Command         | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Starts the development server     |
| `npm run build` | Builds the production application |
| `npm run lint`  | Runs ESLint to check code quality |

## 🚀 Deployment

The project is deployed using **Vercel**.

To deploy your own version:

1. Push the project to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com/).
3. Configure the required environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy the project.

**Note:** This project uses Next.js static export configuration. Ensure the Vercel build and output settings are compatible with the existing `next.config` configuration. The repository also includes a GitHub Actions workflow for GitHub Pages deployment.

## 🔐 Security Notes

- Never expose Supabase service-role keys in frontend code.
- Keep `.env.local` out of GitHub.
- Public administrator registration should remain disabled.
- Database access should be controlled through appropriate Supabase Row Level Security (RLS) policies.

## 📝 Additional Notes

- Client reviews are displayed publicly only after administrator approval.
- Visitors can submit reviews through the review form.
- Portfolio videos open using their supplied video URLs.
- For better performance, large video files can be hosted on dedicated video platforms such as YouTube, Vimeo, or Cloudflare Stream.

## 👨‍💻 Developer

**Dishanthan Pavalendran**

Computer Engineering Undergraduate  
University of Sri Jayewardenepura

- GitHub: https://github.com/PavalendranDishanthan

---

_Developed for S Square Studio._
![alt text]({EF7D7D0D-9C5E-4D17-80E6-6E47208C7ECB}.png)
