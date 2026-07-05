import React from 'react';
import { ArrowUp, Terminal, ShieldAlert } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = 2026; // Fixed per local date and guidelines

  return (
    <footer className="bg-cyber-black border-t border-gray-900 py-12 relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-cyber-blue/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-6">
          
          {/* Logo element */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-cyber-blue/10 border border-cyber-blue/40 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-cyber-blue" />
            </div>
            <span className="font-display text-lg font-black tracking-widest text-white uppercase">
              FUTURE TECH YASH
            </span>
          </div>

          {/* Taglines */}
          <div className="max-w-2xl space-y-2">
            <p className="font-tech text-xl sm:text-2xl font-black text-cyber-blue uppercase tracking-wider">
              “Skill Seekhiye, Career Banaiye, Aur Technology Ki Duniya Mein Apna Bhavishya Majboot Banaiye!”
            </p>
            <p className="font-sans text-xs text-gray-500 uppercase tracking-widest font-bold">
              Sab Kuch Digital, Sab Kuch Possible!
            </p>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-cyber-dark hover:bg-cyber-blue/10 border border-gray-800 hover:border-cyber-blue/60 text-gray-400 hover:text-white rounded-full transition-all duration-300 shadow-md group cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>

          {/* Legal and copyright block */}
          <div className="w-full pt-8 border-t border-gray-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] sm:text-xs text-gray-600">
            <p>© {currentYear} Future Tech Yash. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <span>DESIGNED FOR LEARNING & EXCELLENCE</span>
              <span className="text-cyber-green font-bold">100% ETHICAL & COMPLIANT</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
