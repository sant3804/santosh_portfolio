import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import TerminalWindow from '../components/TerminalWindow';
import CommandLine from '../components/CommandLine';
import NeonSkillCard from '../components/NeonSkillCard';
import { skillsData } from '../data/skillsData';

const Skills = () => {
  const { currentTheme } = useTheme();

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <TerminalWindow title="santosh@portfolio:~$ ./list_skills.sh --all">
        <div className="space-y-8">
          {/* Command */}
          <CommandLine command="list_skills --all" />

          {/* Skills Categories */}
          {Object.entries(skillsData).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.2 }}
              className="space-y-4"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className={`${currentTheme.primary} terminal-glow font-bold text-lg`}>
                  [{category}]
                </div>
                <div className={`flex-1 h-px ${currentTheme.bg}`} />
              </div>

              {/* Skills List */}
              <div className="pl-6 space-y-2">
                {skills.map((skill, index) => (
                  <NeonSkillCard
                    key={skill.name}
                    skill={skill.name}
                    level={skill.level}
                    delay={categoryIndex * 0.2 + index * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="pt-6 border-t border-gray-700"
          >
            <div className="text-gray-500 text-sm space-y-2">
              <div className={`${currentTheme.primary} mb-2`}>Legend:</div>
              <div className="pl-4 space-y-1">
                <div>█████ - Expert / Very Strong</div>
                <div>████░ - Advanced / Strong</div>
                <div>███░░ - Intermediate / Learning</div>
                <div>██░░░ - Basic Understanding</div>
                <div>█░░░░ - Beginner</div>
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

export default Skills;
