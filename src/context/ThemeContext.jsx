import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('green'); // green, blue, purple
  const [soundEnabled, setSoundEnabled] = useState(false);

  const themeColors = {
    green: {
      primary: 'text-terminal-green',
      border: 'border-terminal-green',
      shadow: 'shadow-neon-green',
      bg: 'bg-terminal-green/10',
    },
    blue: {
      primary: 'text-terminal-blue',
      border: 'border-terminal-blue',
      shadow: 'shadow-neon-blue',
      bg: 'bg-terminal-blue/10',
    },
    purple: {
      primary: 'text-terminal-purple',
      border: 'border-terminal-purple',
      shadow: 'shadow-neon-purple',
      bg: 'bg-terminal-purple/10',
    },
  };

  const currentTheme = themeColors[theme];

  const playSound = (type) => {
    if (!soundEnabled) return;
    // Sound implementation placeholder
    console.log(`Playing ${type} sound`);
  };

  return (
    <ThemeContext.Provider 
      value={{ 
        theme, 
        setTheme, 
        currentTheme, 
        soundEnabled, 
        setSoundEnabled,
        playSound 
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
