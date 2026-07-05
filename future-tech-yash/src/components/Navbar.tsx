import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Shield, Cpu, Terminal } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section highligher
      const sections = ['home', 'courses', 'why-us', 'about', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses & Services' },
    { id: 'why-us', label: 'Why Choose Us' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cyber-black/90 backdrop-blur-md border-b border-cyber-blue/30 py-3 shadow-[0_4px_30px_rgba(0,240,255,0.1)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Area */}
          <div 
            onClick={() => scrollTo('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyber-blue to-cyber-purple flex items-center justify-center border border-cyber-blue/50 group-hover:scale-105 transition-transform duration-300">
                <Terminal className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div className="absolute -inset-0.5 bg-cyber-blue/50 rounded-lg blur opacity-30 group-hover:opacity-75 transition duration-300"></div>
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-black tracking-wider bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent">
                FUTURE TECH YASH
              </span>
              <p className="text-[9px] font-mono tracking-widest text-cyber-blue font-bold uppercase leading-none">
                Skill Seekhiye, Career Banaiye
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative font-tech text-lg font-semibold tracking-wider transition-colors duration-200 uppercase cursor-pointer py-1 ${
                    activeSection === link.id
                      ? 'text-cyber-blue'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyber-blue shadow-[0_0_8px_#00f0ff]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Glowing Action Button */}
            <button
              onClick={() => scrollTo('contact')}
              className="relative group px-5 py-2 overflow-hidden rounded-md bg-cyber-black border border-cyber-blue/50 font-tech font-bold uppercase tracking-widest text-cyber-blue transition-all duration-300 hover:text-cyber-black hover:border-transparent cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyber-blue to-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10 flex items-center space-x-1">
                <Cpu className="w-4 h-4" />
                <span>Join Now</span>
              </span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-cyber-blue p-2 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar/Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cyber-dark/95 border-b border-cyber-blue/30 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`block w-full text-left py-2 px-3 rounded-md font-tech text-lg font-bold tracking-wider uppercase ${
                    activeSection === link.id
                      ? 'text-cyber-blue bg-cyber-blue/10 border-l-2 border-cyber-blue'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 border-t border-gray-800 flex flex-col space-y-3">
                <p className="text-[10px] font-mono text-gray-500 uppercase px-3">
                  Sab Kuch Digital, Sab Kuch Possible!
                </p>
                <button
                  onClick={() => scrollTo('contact')}
                  className="w-full text-center py-3 rounded-md bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-tech font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                >
                  WhatsApp Par Connect Karein
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
