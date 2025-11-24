import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import TerminalWindow from '../components/TerminalWindow';
import CommandLine from '../components/CommandLine';
import ProjectTerminalCard from '../components/ProjectTerminalCard';
import { projectsData } from '../data/projectsData';

const Projects = () => {
  const { currentTheme } = useTheme();

  const completedProjects = projectsData.filter(p => p.status === 'Completed');
  const inProgressProjects = projectsData.filter(p => p.status === 'In Progress');

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <TerminalWindow title="santosh@portfolio:~$ ./projects.sh">
        <div className="space-y-6">
          {/* Command */}
          <CommandLine command="open_projects" />

          {/* Completed Projects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 pt-4">
              <div className={`${currentTheme.primary} terminal-glow font-bold text-lg`}>
                [Completed Projects]
              </div>
              <div className={`flex-1 h-px ${currentTheme.bg}`} />
            </div>

            <div className="pl-4 space-y-3">
              {completedProjects.map((project, index) => (
                <ProjectTerminalCard
                  key={project.id}
                  project={project}
                  delay={0.3 + index * 0.1}
                />
              ))}
            </div>
          </motion.div>

          {/* In Progress Projects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 pt-4">
              <div className={`${currentTheme.primary} terminal-glow font-bold text-lg`}>
                [Projects In Progress]
              </div>
              <div className={`flex-1 h-px ${currentTheme.bg}`} />
            </div>

            <div className="pl-4 space-y-3">
              {inProgressProjects.map((project, index) => (
                <ProjectTerminalCard
                  key={project.id}
                  project={project}
                  delay={1 + index * 0.1}
                />
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="pt-6 border-t border-gray-700"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`text-center p-3 rounded ${currentTheme.border} border`}>
                <div className={`text-2xl font-bold ${currentTheme.primary} terminal-glow`}>
                  {projectsData.length}
                </div>
                <div className="text-gray-500 text-sm">Total Projects</div>
              </div>
              <div className={`text-center p-3 rounded ${currentTheme.border} border`}>
                <div className={`text-2xl font-bold ${currentTheme.primary} terminal-glow`}>
                  {completedProjects.length}
                </div>
                <div className="text-gray-500 text-sm">Completed</div>
              </div>
              <div className={`text-center p-3 rounded ${currentTheme.border} border`}>
                <div className={`text-2xl font-bold ${currentTheme.primary} terminal-glow`}>
                  {inProgressProjects.length}
                </div>
                <div className="text-gray-500 text-sm">In Progress</div>
              </div>
              <div className={`text-center p-3 rounded ${currentTheme.border} border`}>
                <div className={`text-2xl font-bold ${currentTheme.primary} terminal-glow`}>
                  10+
                </div>
                <div className="text-gray-500 text-sm">Technologies</div>
              </div>
            </div>
          </motion.div>

          {/* Terminal cursor */}
          <motion.div
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
            className={`${currentTheme.primary} terminal-glow text-sm pt-4`}
          >
            $ _
          </motion.div>
        </div>
      </TerminalWindow>
    </div>
  );
};

export default Projects;
