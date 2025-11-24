import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import TerminalWindow from '../components/TerminalWindow';
import CommandLine from '../components/CommandLine';
import { User, GraduationCap, Heart, MapPin } from 'lucide-react';

const About = () => {
  const { currentTheme } = useTheme();

  const infoItems = [
    { icon: User, label: 'Name', value: 'Santosh Kumar' },
    { icon: User, label: 'Role', value: 'Software Developer (C++, JS, React)' },
    { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE, 2026' },
    { icon: MapPin, label: 'Location', value: 'India' },
  ];

  const interests = [
    'Web Development',
    'Cybersecurity',
    'Drones',
    'Embedded Systems',
    'Problem Solving (DSA)',
    'Ethical Hacking',
  ];

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <TerminalWindow title="santosh@portfolio:~$ cat about.txt">
        <div className="space-y-6">
          {/* Command */}
          <CommandLine command="whoami" />

          {/* Info Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-3 pl-8"
          >
            {infoItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <Icon className={currentTheme.primary} size={20} />
                  <div>
                    <span className="text-gray-500 text-sm">{item.label}:</span>
                    <span className={`${currentTheme.primary} ml-2 font-bold`}>
                      {item.value}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="pt-6 space-y-4"
          >
            <div className={`${currentTheme.primary} terminal-glow`}>
              <CommandLine command="cat description.txt" />
            </div>
            
            <div className="pl-8 space-y-3 text-gray-300 leading-relaxed">
              <p>
                I am a passionate developer who loves building software, solving DSA problems, 
                and exploring cybersecurity. I enjoy working with C++, JavaScript, React, SQL, 
                and building real-world engineering projects like drones, smart voting machines, 
                and RC cars.
              </p>
              <p>
                My goal is to create intelligent, user-friendly applications that solve real 
                problems. I'm constantly learning new technologies and pushing the boundaries 
                of what I can build.
              </p>
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="pt-6"
          >
            <div className={`${currentTheme.primary} terminal-glow mb-4`}>
              <CommandLine command="list_interests" />
            </div>
            
            <div className="pl-8 flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3 + index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  className={`
                    px-3 py-2 rounded cursor-pointer
                    ${currentTheme.border} border-2
                    ${currentTheme.primary} ${currentTheme.shadow}
                    text-sm font-mono
                    hover:bg-white/10 transition-all
                  `}
                >
                  <Heart size={12} className="inline mr-2" />
                  {interest}
                </motion.span>
              ))}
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

export default About;
