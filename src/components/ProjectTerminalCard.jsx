import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';

const ProjectTerminalCard = ({ project, delay = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { currentTheme, playSound } = useTheme();

  const handleToggle = () => {
    playSound('click');
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`
        ${currentTheme.border} border-2 rounded-lg 
        overflow-hidden mb-4
        hover:${currentTheme.shadow}
        transition-all duration-300
        hover:scale-[1.02]
        hover:border-opacity-100
      `}
      style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 100%)'
      }}
    >
      {/* Header */}
      <div className={`px-4 py-3 flex items-center justify-between ${currentTheme.bg} hover:bg-opacity-20`}>
        <button
          onClick={handleToggle}
          className="flex items-center gap-3 flex-1 transition-all duration-300"
        >
          {isExpanded ? (
            <ChevronDown className={currentTheme.primary} size={20} />
          ) : (
            <ChevronRight className={currentTheme.primary} size={20} />
          )}
          <span className={`${currentTheme.primary} terminal-glow font-bold`}>
            {project.icon} {project.name}
          </span>
        </button>
        
        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-sm">{project.status}</span>
          {project.status === 'Completed' && project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`
                px-3 py-1 rounded text-xs font-bold
                ${currentTheme.border} border
                ${currentTheme.primary} ${currentTheme.shadow}
                hover:scale-105 hover:${currentTheme.bg}
                transition-all duration-300
                flex items-center gap-1
              `}
            >
              <ExternalLink size={12} />
              View
            </a>
          )}
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-4 bg-terminal-dark/50 space-y-3">
              {/* Command */}
              <div className="flex items-center gap-2">
                <ChevronRight className={currentTheme.primary} size={16} />
                <code className={`text-sm ${currentTheme.primary}`}>
                  open {project.id}
                </code>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed pl-6">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="pl-6">
                <div className="text-gray-500 text-xs mb-2">Tech Stack:</div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className={`
                        px-2 py-1 text-xs rounded
                        ${currentTheme.border} border
                        ${currentTheme.primary}
                      `}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {project.links && (
                <div className="pl-6 flex gap-4 pt-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`
                        flex items-center gap-1 text-sm
                        ${currentTheme.primary} hover:underline
                      `}
                    >
                      <ExternalLink size={14} />
                      GitHub
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`
                        flex items-center gap-1 text-sm
                        ${currentTheme.primary} hover:underline
                      `}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectTerminalCard;
