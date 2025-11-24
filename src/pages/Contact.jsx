import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import TerminalWindow from '../components/TerminalWindow';
import CommandLine from '../components/CommandLine';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    
    // Create mailto link with form data
    const mailtoLink = `mailto:sk1231384@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    
    // Open email client
    window.open(mailtoLink, '_blank');
    
    // Show success message
    setIsSubmitted(true);
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 2000);
  };

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sk1231384@gmail.com',
      href: 'mailto:sk1231384@gmail.com',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'sant3804',
      href: 'https://github.com/sant3804',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Santosh Kumar',
      href: 'https://www.linkedin.com/in/santosh-kumar08-cse/',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India',
      href: null,
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <TerminalWindow title="santosh@portfolio:~$ ./contact.sh">
        <div className="space-y-6">
          {/* Command */}
          <CommandLine command="send_message" />

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4"
          >
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`
                    p-4 rounded
                    ${currentTheme.border} border
                    ${currentTheme.bg} hover:bg-opacity-30
                    transition-all duration-300
                  `}
                >
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3"
                    >
                      <Icon className={currentTheme.primary} size={24} />
                      <div>
                        <div className="text-gray-500 text-xs">{link.label}</div>
                        <div className={`${currentTheme.primary} font-bold`}>
                          {link.value}
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Icon className={currentTheme.primary} size={24} />
                      <div>
                        <div className="text-gray-500 text-xs">{link.label}</div>
                        <div className={`${currentTheme.primary} font-bold`}>
                          {link.value}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="pt-6"
          >
            <div className={`${currentTheme.primary} terminal-glow mb-4`}>
              <CommandLine command="compose_message" />
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`
                  p-6 rounded text-center
                  ${currentTheme.border} border-2
                  ${currentTheme.bg}
                `}
              >
                <CheckCircle className={`${currentTheme.primary} mx-auto mb-3`} size={48} />
                <div className={`${currentTheme.primary} terminal-glow text-xl font-bold mb-2`}>
                  Message delivered successfully ✔
                </div>
                <div className="text-gray-400 text-sm">
                  Thank you for reaching out! I'll get back to you soon.
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 pl-6">
                {/* Name Input */}
                <div>
                  <label className="text-gray-500 text-sm mb-1 block">
                    $ name:
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`
                      w-full bg-terminal-dark
                      ${currentTheme.border} border-2
                      ${currentTheme.primary}
                      px-3 py-2 rounded
                      focus:${currentTheme.shadow}
                      focus:outline-none
                      font-mono
                    `}
                    placeholder="Enter your name..."
                  />
                </div>

                {/* Email Input */}
                <div>
                  <label className="text-gray-500 text-sm mb-1 block">
                    $ email:
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`
                      w-full bg-terminal-dark
                      ${currentTheme.border} border-2
                      ${currentTheme.primary}
                      px-3 py-2 rounded
                      focus:${currentTheme.shadow}
                      focus:outline-none
                      font-mono
                    `}
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Subject Input */}
                <div>
                  <label className="text-gray-500 text-sm mb-1 block">
                    $ subject:
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={`
                      w-full bg-terminal-dark
                      ${currentTheme.border} border-2
                      ${currentTheme.primary}
                      px-3 py-2 rounded
                      focus:${currentTheme.shadow}
                      focus:outline-none
                      font-mono
                    `}
                    placeholder="What's this about?"
                  />
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="text-gray-500 text-sm mb-1 block">
                    $ message:
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={`
                      w-full bg-terminal-dark
                      ${currentTheme.border} border-2
                      ${currentTheme.primary}
                      px-3 py-2 rounded
                      focus:${currentTheme.shadow}
                      focus:outline-none
                      font-mono resize-none
                    `}
                    placeholder="Type your message here..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    w-full py-3 rounded
                    ${currentTheme.border} border-2
                    ${currentTheme.primary} ${currentTheme.shadow}
                    font-bold font-mono
                    hover:${currentTheme.bg}
                    transition-all duration-300
                    flex items-center justify-center gap-2
                  `}
                >
                  <Send size={20} />
                  send_message
                </motion.button>
              </form>
            )}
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

export default Contact;
