import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Home, User, Code, Briefcase, Mail } from 'lucide-react';

const NavbarTerminal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentTheme, theme, setTheme, soundEnabled, setSoundEnabled } = useTheme();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'home', icon: Home },
    { path: '/about', label: 'about', icon: User },
    { path: '/skills', label: 'skills', icon: Code },
    { path: '/projects', label: 'projects', icon: Briefcase },
    { path: '/contact', label: 'contact', icon: Mail },
  ];

  const themeColors = [
    { name: 'green', color: 'bg-terminal-green' },
    { name: 'blue', color: 'bg-terminal-blue' },
    { name: 'purple', color: 'bg-terminal-purple' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${currentTheme.border} border-b backdrop-blur-md bg-terminal-dark/90`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.span
              className={`text-xl font-bold ${currentTheme.primary} terminal-glow`}
              whileHover={{ scale: 1.05 }}
            >
              santosh@portfolio:~$
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-2 text-sm font-mono
                    ${isActive ? currentTheme.primary + ' terminal-glow' : 'text-gray-400'}
                    hover:${currentTheme.primary} transition-colors duration-300
                  `}
                >
                  <Icon size={16} />
                  <span>&gt; {item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Theme Switcher */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex gap-2">
              {themeColors.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setTheme(t.name)}
                  className={`
                    w-6 h-6 rounded-full ${t.color}
                    ${theme === t.name ? 'ring-2 ring-white ring-offset-2 ring-offset-terminal-dark' : ''}
                    hover:scale-110 transition-transform
                  `}
                  aria-label={`Switch to ${t.name} theme`}
                />
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden ${currentTheme.primary}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className={`md:hidden ${currentTheme.border} border-t bg-terminal-dark`}
        >
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-2 py-2 px-3 rounded
                    ${isActive ? currentTheme.primary + ' ' + currentTheme.bg : 'text-gray-400'}
                    hover:${currentTheme.primary} transition-colors duration-300
                  `}
                >
                  <Icon size={16} />
                  <span>&gt; {item.label}</span>
                </Link>
              );
            })}

            {/* Mobile Theme Controls */}
            <div className="flex items-center justify-center pt-3 border-t border-gray-700">
              <div className="flex gap-2">
                {themeColors.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setTheme(t.name)}
                    className={`
                      w-8 h-8 rounded-full ${t.color}
                      ${theme === t.name ? 'ring-2 ring-white' : ''}
                    `}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default NavbarTerminal;
