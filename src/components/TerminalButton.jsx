import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const TerminalButton = ({ 
  command, 
  description, 
  onClick, 
  to,
  delay = 0,
  className = '' 
}) => {
  const { currentTheme, playSound } = useTheme();
  const navigate = useNavigate();

  const handleClick = () => {
    playSound('click');
    if (onClick) {
      onClick();
    }
    if (to) {
      navigate(to);
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      whileHover={{ 
        scale: 1.02, 
        x: 10,
        transition: { duration: 0.2 } 
      }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={`
        group relative w-full text-left px-4 py-3 
        ${currentTheme.border} border-l-4 
        hover:${currentTheme.bg}
        transition-all duration-300
        ${className}
      `}
    >
      <div className="flex items-center gap-3">
        <span className={`${currentTheme.primary} terminal-glow font-bold`}>
          &gt; {command}
        </span>
        {description && (
          <span className="text-gray-500 text-sm">
            {description}
          </span>
        )}
      </div>
      <motion.div
        className={`absolute left-0 top-0 h-full w-1 ${currentTheme.bg}`}
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.button>
  );
};

export default TerminalButton;
