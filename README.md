<div align="center">

# ⚡ Awnish Kumar Jaiswal — Developer Portfolio

**A premium, interactive, futuristic developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://awnish-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-awnishkj-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/awnishkj)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Awnish%20Kumar%20Jaiswal-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/awnish-kumar-jaiswal-9279ba296)

![Portfolio Preview](https://img.shields.io/badge/Status-Available%20for%20Opportunities-22C55E?style=flat-square&logo=circle&logoColor=white)

</div>

---

## ✨ Overview

A production-quality personal developer portfolio showcasing projects, skills, experience, and resume — built with a **futuristic dark aesthetic**, animated Pulse Network background, and premium interactive features designed for a memorable recruiter experience.

---

## 🚀 Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | React 18, Vite 5 |
| **Styling** | Tailwind CSS 3, Custom CSS |
| **Animation** | Framer Motion 11 |
| **Icons** | Lucide React |
| **Language** | JavaScript ES6+ |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
src/
├── assets/
│   └── profile.png
├── components/
│   ├── Navbar.jsx            # Fixed nav with active section tracking
│   ├── Hero.jsx              # Animated hero with 3D tilt scene
│   ├── About.jsx             # About section with rotating badge
│   ├── Skills.jsx            # 10-category interactive skills grid
│   ├── Projects.jsx          # Project cards with perspective tilt
│   ├── ProjectModal.jsx      # Case-study modal for each project
│   ├── Journey.jsx           # Expandable timeline (experience + education)
│   ├── Resume.jsx            # Resume preview + PDF download
│   ├── GitHubSection.jsx     # GitHub repos showcase
│   ├── Contact.jsx           # Contact cards + magnetic CTA buttons
│   ├── Footer.jsx            # Footer with scroll-to-top
│   ├── PulseNetworkBackground.jsx  # Canvas-based animated background
│   ├── PortfolioTerminal.jsx # Interactive terminal (8 commands)
│   ├── AnimatedTerminal.jsx  # Typewriter boot sequence in hero
│   ├── CustomCursor.jsx      # Custom cursor with hover effects
│   ├── ScrollProgress.jsx    # Top scroll progress indicator
│   └── MouseBackground.jsx   # Legacy — superseded by PulseNetwork
├── data/
│   ├── config.js             # Personal info & social links
│   ├── projects.js           # Project data
│   └── skills.js             # Skills by category
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#09090B` |
| Card surface | `#14141B` |
| Primary accent | `#8B5CF6` (Violet) |
| Secondary accent | `#6366F1` (Indigo) |
| Cyan accent | `#22D3EE` |
| Body text | `#F5F5F7` |
| Muted text | `#71717A` |
| Heading font | Space Grotesk |
| Body font | Inter |

---

## 🌟 Features

### Visual
- **Pulse Network Background** — Canvas-based particle network with live light pulses traveling along edges
- **Custom Cursor** — Violet ring cursor with hover expansion (desktop only)
- **Scroll Progress Bar** — Gradient indicator at viewport top
- **Animated Role Chip** — Cycles through Full Stack Developer → React Developer → Software Engineer

### Sections
| Section | Highlights |
|---------|-----------|
| **Hero** | 3D tilt scene, profile photo, animated code card, typewriter terminal |
| **About** | Rotating SVG badge, staggered text reveal |
| **Skills** | 10 categories, hover glow cards, core stack strip |
| **Projects** | Perspective tilt cards, case-study modals |
| **Journey** | Expandable timeline, education, 6 certifications |
| **Resume** | PDF preview card, download + view buttons |
| **GitHub** | 4 real repo cards, profile banner |
| **Contact** | Magnetic CTA buttons, contact info cards |

### Interactive Terminal
Open via the `>_` button (bottom-right). Supported commands:

```
help · about · skills · projects · journey · resume · contact · clear
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/awnishkj/awnish-portfolio.git
cd awnish-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔧 Configuration

Update your personal information in **`src/data/config.js`** before deploying:

```js
export const personalInfo = {
  name:     "Awnish Kumar Jaiswal",
  email:    "awnishkj2004@gmail.com",
  github:   "https://github.com/awnishkj",
  linkedin: "https://www.linkedin.com/in/awnish-kumar-jaiswal-9279ba296",
};
```

Update project GitHub URLs in **`src/data/projects.js`**.

Add your resume PDF at **`public/Awnish-Kumar-Jaiswal-Resume.pdf`**.

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub, then:
# 1. Go to vercel.com → New Project
# 2. Import awnish-portfolio
# 3. Click Deploy (Vite auto-detected)
```

The included `vercel.json` handles SPA routing automatically.

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Designed & built by [Awnish Kumar Jaiswal](https://github.com/awnishkj)**

⭐ Star this repo if you found it useful!

</div>
