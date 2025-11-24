import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const TerminalWindow = ({ children, title = 'terminal@santosh:~$' }) => {
  const { currentTheme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.01 }}
      className={`
        relative w-full max-w-4xl mx-auto 
        ${currentTheme.border} ${currentTheme.shadow} 
        border-2 rounded-lg overflow-hidden
        scanline
        backdrop-blur-sm
      `}
      style={{
        boxShadow: '0 0 30px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Terminal Header */}
      <div className={`${currentTheme.bg} ${currentTheme.border} border-b-2 px-4 py-2 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-terminal-red"></div>
          <div className="w-3 h-3 rounded-full bg-terminal-yellow"></div>
          <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
        </div>
        <div className={`text-sm ${currentTheme.primary} terminal-glow`}>
          {title}
        </div>
        <div className="w-16"></div>
      </div>

      {/* Terminal Body */}
      <div className="bg-terminal-dark/95 backdrop-blur-sm p-6 min-h-[300px]">
        {children}
      </div>
    </motion.div>
  );
};

export default TerminalWindow;
