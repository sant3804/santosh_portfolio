# 🖥️ Terminal Portfolio - Santosh Kumar

A futuristic, hacker-themed terminal/console portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

![Portfolio Preview](https://img.shields.io/badge/React-19.1-blue) ![Vite](https://img.shields.io/badge/Vite-7.1-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-4.1-cyan)

## 🎨 Features

- **🌈 Terminal Theme**: Authentic console/terminal design with neon colors
- **⌨️ Typing Animations**: Realistic typing effects and blinking cursor
- **🎭 Multiple Themes**: Switch between green, blue, and purple color schemes
- **✨ Smooth Transitions**: Page transitions powered by Framer Motion
- **📱 Fully Responsive**: Works perfectly on all devices
- **🔊 Sound Toggle**: Optional sound effects for commands (toggleable)
- **🎬 CRT Effects**: Scanline, flicker, and vignette effects for retro feel
- **🚀 Fast Performance**: Built with Vite for lightning-fast loading

## 📂 Project Structure

```
1stgpt/
├── src/
│   ├── components/
│   │   ├── CommandLine.jsx          # Command prompt component
│   │   ├── CRTScreenEffect.jsx      # CRT screen effects
│   │   ├── NavbarTerminal.jsx       # Navigation bar
│   │   ├── NeonSkillCard.jsx        # Skill cards with progress bars
│   │   ├── ProjectTerminalCard.jsx  # Expandable project cards
│   │   ├── TerminalButton.jsx       # Interactive terminal buttons
│   │   ├── TerminalWindow.jsx       # Terminal window wrapper
│   │   └── TypingText.jsx           # Typing animation component
│   ├── context/
│   │   └── ThemeContext.jsx         # Theme management context
│   ├── data/
│   │   ├── projectsData.js          # Projects information
│   │   └── skillsData.js            # Skills information
│   ├── pages/
│   │   ├── About.jsx                # About page
│   │   ├── Contact.jsx              # Contact page with form
│   │   ├── Home.jsx                 # Home page with boot animation
│   │   ├── Projects.jsx             # Projects showcase
│   │   └── Skills.jsx               # Skills display
│   ├── App.jsx                      # Main app component
│   ├── index.css                    # Global styles
│   └── main.jsx                     # Entry point
├── tailwind.config.cjs              # Tailwind configuration
├── vite.config.js                   # Vite configuration
└── package.json                     # Dependencies
```

## 🛠️ Technologies Used

- **React 19.1** - UI library
- **Vite 7.1** - Build tool
- **Tailwind CSS 4.1** - Styling
- **Framer Motion** - Animations
- **React Router DOM** - Routing
- **Lucide React** - Icons

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 1stgpt
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Theme Customization

The portfolio supports three color themes:

### Green (Default)
- Primary: `#15ff77`
- Neon glow effects

### Blue
- Primary: `#4afcff`
- Ocean-inspired neon

### Purple
- Primary: `#BC7CFF`
- Cyberpunk aesthetic

Toggle themes using the color picker in the navigation bar.

## 📄 Pages Overview

### 🏠 Home
- Boot-up animation sequence
- Typing introduction
- Command menu navigation

### 👤 About
- Personal information
- Education details
- Interests and hobbies
- Professional description

### 💻 Skills
- Categorized skill list
- Visual progress bars
- 8 major categories:
  - Programming Languages
  - Web Development
  - Backend & Databases
  - Tools
  - CS Subjects
  - Cybersecurity
  - Hardware/Embedded

### 🚀 Projects
- 6 featured projects
- Expandable cards
- Tech stack tags
- Status indicators
- Project statistics

### 📧 Contact
- Contact form
- Social media links
- Email integration
- Success confirmation

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
vercel
```

Or use the Vercel dashboard:
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Vercel will auto-detect Vite
4. Click "Deploy"

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update vite.config.js:
```javascript
export default defineConfig({
  base: '/portfolio/',
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

## 🎯 Customization Guide

### Update Personal Information

1. **Projects**: Edit `src/data/projectsData.js`
2. **Skills**: Edit `src/data/skillsData.js`
3. **About**: Edit `src/pages/About.jsx`
4. **Contact Links**: Edit `src/pages/Contact.jsx`

### Change Colors

Edit `tailwind.config.cjs`:
```javascript
colors: {
  terminal: {
    dark: '#0a0f0a',
    green: '#15ff77',
    // Add your custom colors
  }
}
```

### Add New Pages

1. Create page in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/NavbarTerminal.jsx`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Santosh Kumar**
- GitHub: [@sant3804](https://github.com/sant3804)
- Role: Software Developer & C++/JavaScript Engineer
- Education: B.Tech CSE, 2026

## 🙏 Acknowledgments

- Fira Code font family
- React community
- Framer Motion team
- Tailwind CSS team

## 🔮 Future Enhancements

- [ ] Add blog section
- [ ] Integrate CMS for easy content updates
- [ ] Add particle.js background
- [ ] Implement actual sound effects
- [ ] Add resume download feature
- [ ] Create admin panel
- [ ] Add dark/light mode toggle
- [ ] Implement analytics

---

⭐ If you like this project, please give it a star!

Built with ❤️ using React + Vite + Tailwind CSS
