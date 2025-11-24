import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import NavbarTerminal from './components/NavbarTerminal';
import CRTScreenEffect from './components/CRTScreenEffect';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="relative min-h-screen bg-terminal-dark overflow-hidden">
          {/* Animated background grid */}
          <div className="fixed inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(21, 255, 119, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(21, 255, 119, 0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              animation: 'grid-move 20s linear infinite'
            }}></div>
          </div>
          
          {/* CRT Screen Effects */}
          <CRTScreenEffect />

          {/* Navigation */}
          <NavbarTerminal />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}
