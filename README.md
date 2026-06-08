# James Cabrera — Cyberpunk Portfolio

A premium futuristic portfolio website built with **Next.js 15**, **Framer Motion**, **Three.js**, and a **Black + Red Cyberpunk** aesthetic.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed ([nodejs.org](https://nodejs.org))
- npm or yarn

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

---

## ✏️ Customization Guide

### 📝 Change Your Name & Info
Edit `components/sections/HeroSection.tsx`:
```tsx
// Line ~80: Change name
<span style={{ color: "var(--red-primary)" }}>
  CABRERA  ← change this
</span>
```

Edit `components/ui/LoadingScreen.tsx`:
```tsx
// Change "JAMES CABRERA" text at the bottom
```

### 🖼️ Add Your Profile Photo
In `components/sections/HeroSection.tsx`, replace the initials block with:
```tsx
import Image from "next/image";
// ...
<Image src="/profile.jpg" alt="James Cabrera" fill className="object-cover" />
```
Then place your photo at `public/profile.jpg`.

Do the same in `AboutSection.tsx`.

### 🎨 Change Color Theme
Edit `app/globals.css` at the top:
```css
:root {
  --red-primary: #ff2d2d;   /* Main accent color */
  --red-secondary: #ff4d4d; /* Hover states */
  --dark-bg: #050505;       /* Page background */
  --dark-card: #0d0d0d;     /* Card background */
}
```

### 📦 Update Your Projects
Edit `components/sections/ProjectsSection.tsx`:
```tsx
const projects = [
  {
    title: "Your Project Name",
    description: "Project description...",
    tech: ["React", "Node.js", "MySQL"],
    github: "https://github.com/yourusername/project",
    demo: "https://yourproject.com",
  },
  // ... more projects
];
```

### 💼 Update Skills
Edit `components/sections/SkillsSection.tsx`:
```tsx
const skills = [
  { name: "React", icon: "⚛️", desc: "Component-driven UIs", level: "Advanced" },
  // Add or remove skills here
];
```
Level options: `"Advanced"` | `"Intermediate"` | `"Beginner"`

### 🗓️ Update Experience Timeline
Edit `components/sections/ExperienceSection.tsx`:
```tsx
const experiences = [
  {
    period: "2023–2024",
    title: "Your Role",
    company: "Company Name",
    description: "What you did...",
    tags: ["React", "Node.js"],
  },
];
```

### 📬 Update Contact Info
Edit `components/sections/ContactSection.tsx`:
```tsx
{ icon: Mail, label: "Email", value: "your@email.com" },
{ icon: Phone, label: "Phone", value: "+63 912 000 0000" },
{ icon: MapPin, label: "Location", value: "Your City, Country" },
```

### 📄 Add Your CV for Download
1. Place your CV at `public/cv.pdf`
2. In `HeroSection.tsx`, update the Download CV button:
```tsx
<a href="/cv.pdf" download className="btn-outline flex items-center gap-2">
  <Download size={14} />
  Download CV
</a>
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Scroll & entrance animations |
| React Three Fiber | 3D particle background |
| Three.js | 3D rendering engine |
| Lucide React | Icons |

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css         ← All design tokens & base styles
│   ├── layout.tsx          ← Root layout & metadata
│   └── page.tsx            ← Main page (assembles all sections)
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   ├── three/
│   │   └── ThreeBackground.tsx  ← 3D particle scene
│   └── ui/
│       ├── Cursor.tsx           ← Custom red cursor
│       ├── LoadingScreen.tsx    ← Cinematic intro
│       ├── Navbar.tsx
│       └── Footer.tsx
└── public/                 ← Put profile.jpg, cv.pdf here
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended — Free)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy — done!

### Deploy to Netlify
```bash
npm run build
# Upload the `.next` folder to Netlify
```

---

## 💡 Tips

- **Replace the "JC" initials** with a real photo for a more personal touch
- **Update all links** (GitHub, LinkedIn, etc.) in `ContactSection.tsx` and `Footer.tsx`
- **Test on mobile** — all sections are fully responsive
- The **loading screen** plays once per visit — users won't see it again unless they refresh
- The **Three.js background** is lazy-loaded for performance

---

## 📞 Support

Built by Claude (Anthropic). Customize freely and make it your own!
