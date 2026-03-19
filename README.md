# Duleesha Wijesiri — Portfolio Website

A modern, dark-themed portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Global styles, animations, fonts
│   ├── layout.tsx        # Root layout & metadata
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx        # Sticky nav with active section tracking
│   ├── Hero.tsx          # Hero with animated particle canvas
│   ├── Experience.tsx    # Timeline of internships
│   ├── Education.tsx     # Education cards
│   ├── Skills.tsx        # Skill cloud + grouped cards
│   ├── Achievements.tsx  # Extracurricular achievements
│   ├── Contact.tsx       # Contact form + info
│   └── Footer.tsx        # Footer
├── public/
│   └── cv.pdf            # ← Place your CV PDF here!
└── package.json
```

## ✅ Features

- **Animated particle background** on hero section
- **Scroll-triggered animations** for every section
- **Active section tracking** in navbar
- **Contact form** that opens default mail client
- **Fully responsive** — mobile, tablet, desktop
- **Dark theme** with blue accent colors matching your CV
- **Smooth scroll** navigation
- **Download CV** button in navbar

## 📝 Customization

- **Add your photo**: Replace the `DW` initials in `Hero.tsx` with an `<Image>` tag
- **CV download**: Place your PDF at `public/cv.pdf`
- **Deploy**: Push to GitHub, then deploy on [Vercel](https://vercel.com) for free

## 🌐 Deploy to Vercel (Free)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Click Deploy — done!
