# Neural Nexus — Mithun R Portfolio

A futuristic, AI-inspired portfolio built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion + Three.js**. Features a glassmorphism UI, an interactive Three.js neural-network background, a typing hero animation, animated timelines/stat counters, a floating AI assistant widget, dark/light mode, custom cursor, and a scroll progress bar.

## 1. Before you run it — add your photo

The hero section expects a photo at:

```
public/profile.jpg
```

Drop your photo in and rename it to `profile.jpg` (or edit the `src` path in `src/components/Hero.tsx`). If the file is missing, the card will simply render without an image — nothing breaks.

Optionally, add your résumé PDF at `public/resume.pdf` so the "Download Resume" button works — it currently points at `/resume.pdf`.

## 2. Run it locally in VS Code

**Requirements:** Node.js 18+ and npm installed.

```bash
# 1. Open this folder in VS Code
code .

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) — open it in your browser. Hot reload is on, so edits in `src/` show up instantly.

### Useful scripts
| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |

## 3. Project structure

```
mithun-portfolio/
├── public/
│   ├── favicon.svg
│   ├── profile.jpg        ← add your photo here
│   └── resume.pdf          ← add your resume here (optional)
├── src/
│   ├── components/
│   │   ├── AIAssistant.tsx
│   │   ├── About.tsx
│   │   ├── CertsAndActivities.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Internship.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── Navbar.tsx
│   │   ├── NeuralBackground.tsx   ← Three.js signature visual
│   │   ├── Projects.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── Skills.tsx
│   │   ├── StatCounter.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── TypingText.tsx
│   ├── data/
│   │   └── content.ts      ← ALL your resume text lives here — edit freely
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── package.json
```

**To update any content** (name, projects, skills, education, etc.), edit `src/data/content.ts` — the components read from that file, so you never need to touch component code just to change text.

## 4. Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel login
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

### Option B — GitHub + Vercel dashboard
```bash
git init
git add .
git commit -m "Initial commit: Neural Nexus portfolio"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
Then on [vercel.com](https://vercel.com):
1. Click **New Project** → import your GitHub repo.
2. Framework preset: **Vite** (auto-detected).
3. Build command: `npm run build` · Output directory: `dist` (already set in `vercel.json`).
4. Click **Deploy**.

Every push to `main` will auto-redeploy.

## 5. Customizing the theme

Design tokens live in `tailwind.config.js` under `theme.extend.colors.nexus` (violet/cyan/magenta accents) and `void`/`mist` (dark/light backgrounds). Fonts are Space Grotesk (display), Inter (body), and JetBrains Mono (labels/data), loaded via Google Fonts in `index.html`.

## 6. Known notes

- The contact form uses a `mailto:` handoff (no backend required) — swap it for a real API/EmailJS integration if you want in-app delivery.
- The AI Assistant widget is a lightweight rule-based demo, not a live LLM connection — wire it to the Anthropic API if you want real conversational answers.
- LinkedIn URL in `src/data/content.ts` is a placeholder — replace `profile.linkedin` with your real profile link.
