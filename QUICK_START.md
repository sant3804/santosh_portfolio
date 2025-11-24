# 🚀 Quick Setup Guide

## Step 1: Verify Installation
All dependencies should already be installed. Verify by running:
```bash
npm list react react-dom react-router-dom framer-motion lucide-react
```

## Step 2: Start Development Server
```bash
npm run dev
```

The application will start at: `http://localhost:5173`

## Step 3: Build for Production
```bash
npm run build
```

## Step 4: Preview Production Build
```bash
npm run preview
```

## 🎨 Theme Features

### Available Themes
- **Green** (default) - Classic terminal green
- **Blue** - Cyberpunk blue
- **Purple** - Hacker purple

### Toggle Themes
Click the colored circles in the top-right corner of the navigation bar.

### Sound Effects
Click the speaker icon to enable/disable sound effects.

## 📱 Navigation

The portfolio includes 5 main pages:

1. **Home** (`/`) - Boot animation and command menu
2. **About** (`/about`) - Personal information and interests
3. **Skills** (`/skills`) - Technical skills with progress bars
4. **Projects** (`/projects`) - Portfolio projects showcase
5. **Contact** (`/contact`) - Contact form and social links

## 🔧 Customization Quick Start

### Update Projects
Edit: `src/data/projectsData.js`

### Update Skills
Edit: `src/data/skillsData.js`

### Update About Info
Edit: `src/pages/About.jsx`

### Update Contact Links
Edit: `src/pages/Contact.jsx` (lines 25-50)

## 🌐 Deploy to Vercel (Fastest)

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live in seconds.

## 🎯 Key Features

✅ Typing animations
✅ Terminal theme with neon effects
✅ Smooth page transitions
✅ Responsive design
✅ Theme switcher (3 colors)
✅ CRT screen effects
✅ Interactive project cards
✅ Contact form with validation
✅ Blinking cursor
✅ Boot-up sequence

## 📊 Performance Tips

- Images are optimized
- Lazy loading implemented
- Code splitting enabled
- Tailwind CSS purges unused styles
- Vite provides fast HMR

## 🐛 Common Issues

### Issue: Port 5173 already in use
**Solution:**
```bash
npx kill-port 5173
```

### Issue: Module not found
**Solution:**
```bash
npm install
```

### Issue: Build fails
**Solution:**
```bash
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

## 📚 Documentation

Full documentation available in `PORTFOLIO_README.md`

## ✨ Enjoy Your Portfolio!

Your terminal-themed portfolio is ready to showcase your skills!
