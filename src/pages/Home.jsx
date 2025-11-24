import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import TerminalWindow from '../components/TerminalWindow';
import TypingText from '../components/TypingText';
import TerminalButton from '../components/TerminalButton';
import CommandLine from '../components/CommandLine';

const Home = () => {
  const [bootComplete, setBootComplete] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const { currentTheme } = useTheme();

  useEffect(() => {
    // Boot sequence timing
    const bootTimer = setTimeout(() => setBootComplete(true), 2000);
    const introTimer = setTimeout(() => setShowIntro(true), 2500);
    const menuTimer = setTimeout(() => setShowMenu(true), 4500);

    return () => {
      clearTimeout(bootTimer);
      clearTimeout(introTimer);
      clearTimeout(menuTimer);
    };
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <TerminalWindow title="santosh@portfolio:~$ ./start.sh">
        <div className="space-y-4">
          {/* Boot Animation */}
          <div className="space-y-2">
            <TypingText 
              text="Initializing portfolio..." 
              speed={30}
              showCursor={false}
            />
            <TypingText 
              text="Loading Santosh Kumar..." 
              speed={30}
              delay={800}
              showCursor={false}
            />
            {bootComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`${currentTheme.primary} terminal-glow`}
              >
                System online ✔
              </motion.div>
            )}
          </div>

          {/* Command Line */}
          {showIntro && (
            <div className="pt-6">
              <CommandLine command="hello_world" />
            </div>
          )}

          {/* Introduction */}
          {showIntro && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-2 pl-8 pt-2"
            >
              <TypingText 
                text="Hi, I am Santosh Kumar." 
                speed={40}
                className="text-xl"
              />
              <TypingText 
                text="Software Engineer focused on building reliable applications and solving complex problems." 
                speed={40}
                delay={1000}
                className="text-lg text-gray-400"
              />
            </motion.div>
          )}

          {/* Menu */}
          {showMenu && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-3 pt-8"
            >
              <div className={`${currentTheme.primary} text-sm mb-4 terminal-glow`}>
                Available commands:
              </div>

              <TerminalButton
                command="about"
                description="Learn more about me"
                to="/about"
                delay={0}
              />

              <TerminalButton
                command="skills"
                description="View technical skills"
                to="/skills"
                delay={0.1}
              />

              <TerminalButton
                command="projects"
                description="Explore my projects"
                to="/projects"
                delay={0.2}
              />

              <TerminalButton
                command="contact"
                description="Get in touch"
                to="/contact"
                delay={0.3}
              />

              {/* Decorative cursor */}
              <motion.div
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
                className={`${currentTheme.primary} terminal-glow text-sm pt-4`}
              >
                $ _
              </motion.div>
            </motion.div>
          )}
        </div>
      </TerminalWindow>

      {/* ASCII Art with floating animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 5, duration: 1 }}
        className={`mt-8 text-center ${currentTheme.primary} text-xs opacity-40 font-mono`}
        style={{ animation: 'float 3s ease-in-out infinite' }}
      >
        <pre className="terminal-glow">
{`
   _____ ____  
  / ___// __ \\ 
  \\__ \\/ / / / 
 ___/ / /_/ /  
/____/\\____/   
`}
        </pre>
        <div className="mt-2 text-[10px] opacity-50">
          "Code. Create. Innovate. Repeat." 🚀
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
