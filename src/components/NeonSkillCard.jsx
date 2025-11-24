import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const NeonSkillCard = ({ skill, level, delay = 0 }) => {
  const { currentTheme } = useTheme();
  
  // Calculate width percentage based on level (1-5 scale)
  const percentage = (level / 5) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="mb-3"
    >
      {/* Skill Name */}
      <div className="flex items-center justify-between mb-1">
        <span className={`${currentTheme.primary} text-sm font-mono`}>
          {skill}
        </span>
        <span className="text-gray-500 text-xs">
          {'█'.repeat(level)}{'░'.repeat(5 - level)}
        </span>
      </div>

      {/* Progress Bar */}
      <div className={`h-2 ${currentTheme.border} border rounded-full overflow-hidden bg-terminal-dark`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
          whileHover={{ scale: 1.05, height: 10 }}
          className={`h-full ${currentTheme.bg} ${currentTheme.shadow} relative cursor-pointer`}
          style={{
            background: `linear-gradient(90deg, currentColor, transparent)`,
            filter: 'drop-shadow(0 0 8px currentColor)'
          }}
        >
          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
              x: ['-100%', '100%']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 w-1/2"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default NeonSkillCard;
