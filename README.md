# Awnish Kumar Jaiswal — Portfolio

Premium personal developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion 11
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

## Before deploying

Update your personal details in **`src/data/config.js`**:

```js
export const personalInfo = {
  email:    "your.email@example.com",   // ← your real email
  github:   "https://github.com/...",   // ← your GitHub URL
  linkedin: "https://linkedin.com/...", // ← your LinkedIn URL
};
```

Also update `githubUrl` and `liveUrl` for each project in **`src/data/projects.js`**.

## Deploy to Vercel

```bash
npm run build
# then push to GitHub and import in vercel.com
```

The included `vercel.json` handles SPA routing automatically.
