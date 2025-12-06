# Fake Hacking UI — Frontend-only Vite + React

This repository is a front-end-only, decorative "hacker" dashboard for demo/visual purposes. It simulates a hacking console, IP finder, and login, but performs no real attacks or backend calls by default.

Features:
- Vite + React app
- Client-side login (username: `muhammad saqib`, password: `242242`)
- Matrix-style animated background
- Fake console streaming logs
- Fake IP finder (simulated)
- All client-side — safe to deploy to Vercel

How to run locally:
1. Install dependencies:
   npm install

2. Start dev server:
   npm run dev
   Open http://localhost:5173

Build for production:
- npm run build
- npm run preview (to preview the production build locally)

Deploy to Vercel:
1. Create a GitHub repository and push these files.
2. Go to https://vercel.com, sign in and choose "Import Project".
3. Select your GitHub repo, accept defaults (Vite is recognized).
4. Deploy. No server or environment variables required.

Customization:
- Edit UI text, add/remove simulated modules in `src/components`.
- If you want real client-side calls (e.g., fetch client IP from a public API), I can add optional toggles — these will still be front-end calls.

Safety & disclaimer:
- This project is purely aesthetic and educational. Do not use it for malicious activity.
- I did not include any backend or real exploits.

If you want, I can:
- Create a repository for you (if you provide owner/repo) and push these files.
- Add a GitHub Actions workflow or Vercel settings.
- Add optional real public-API calls (ipify, etc.) as client-side toggles.