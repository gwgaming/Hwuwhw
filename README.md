# Raza Sofa Repair — Next.js + Firebase (GitHub-ready)

This repo is a minimal Next.js + Tailwind + Firebase project for the website in your screenshots.
It includes an admin panel at `/admin` with login and basic management for Posts, Gallery, Testimonials, and Settings.

## Quick setup (local)

1. Install Node 18+ and npm.
2. `npm install`
3. Create a Firebase project and enable Authentication (Email/Password), Firestore, and Storage.
4. Copy `.env.local.example` to `.env.local` and fill your Firebase config.
5. Create an admin user in Firebase Auth (email + password) to login to `/admin/login`.
6. `npm run dev` and open `http://localhost:3000`.

## Deploy to Vercel (recommended)

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. In Vercel project settings add the environment variables (same keys as `.env.local.example`).
4. Deploy — Vercel will run `npm run build` automatically.

## Notes

- This project uses client-side Firebase SDK.
- For production tighten Firestore & Storage rules and add role-based admin checks.
- When uploading images, it's better to store the storage path (e.g., `posts/123_img.jpg`) along with the download URL so deleting from storage is simpler.