import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ChevronRight } from 'lucide-react';

const CommandLine = ({ command, className = '' }) => {
  const { currentTheme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-2 ${className}`}
    >
      <ChevronRight className={`${currentTheme.primary} terminal-glow`} size={20} />
      <span className={`${currentTheme.primary} terminal-glow font-bold`}>
        {command}
      </span>
    </motion.div>
  );
};

export default CommandLine;
