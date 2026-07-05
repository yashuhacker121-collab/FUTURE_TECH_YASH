import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Shield, MessageSquare, ArrowRight, Play, Cpu, Sparkles } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hi Future Tech Yash! Mujhe aapke cyber security, ethical hacking aur programming courses ke baare mein jankari chahiye.");
    window.open(`https://wa.me/919468244997?text=${text}`, '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-cyber-black">
      {/* Moving Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid-bg opacity-40 pointer-events-none animate-grid-move"></div>
      
      {/* Background Radial Glow Filters */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyber-blue/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full bg-cyber-purple/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-cyber-green/5 blur-[80px] pointer-events-none"></div>

      {/* Cyber Scanline Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent absolute top-0 left-0 right-0 animate-scanline"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text Content (Left 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Upper Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-cyber-blue/10 border border-cyber-blue/30 rounded-full py-1.5 px-4 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-cyber-blue animate-ping"></span>
              <span className="font-mono text-xs text-cyber-blue font-bold tracking-widest uppercase">
                // SYSTEM_STATUS: ONLINE & VERIFIED
              </span>
            </motion.div>

            {/* Main Title Heading */}
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight"
              >
                FUTURE TECH <br />
                <span className="bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-green bg-clip-text text-transparent animate-glow-pulse">
                  YASH
                </span>
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-1 w-24 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full"
              ></motion.div>
            </div>

            {/* Primary & Secondary Taglines in Hindi/Hinglish */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              <h2 className="font-tech text-xl sm:text-2xl md:text-3xl font-black text-cyber-green tracking-wide leading-relaxed">
                ⚡ Silent But Dangerous <br />
                Keyboard Ki Awaaz Se Pehchaan Hai, <br />
                Game Badalna Meri Shaan Hai. ⚡💀 FUTURE TECH YASH 💀
              </h2>
              <p className="font-sans text-gray-400 text-lg max-w-xl leading-relaxed">
                Aaj hi computer programming, full-stack website development, legal ethical hacking, aur system safety seekh kar tech world mein apna bhavishya banayein.
                <br />
                <span className="text-white font-semibold font-tech text-xl block mt-2 border-l-2 border-cyber-purple pl-3">
                  “Sab Kuch Digital, Sab Kuch Possible!”
                </span>
              </p>
            </motion.div>

            {/* Quick Tech Highlights Badge Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-3 font-mono text-xs text-gray-400"
            >
              <div className="px-3 py-1 bg-cyber-dark/80 border border-gray-800 rounded">#EthicalHacking</div>
              <div className="px-3 py-1 bg-cyber-dark/80 border border-gray-800 rounded">#WebDevelopment</div>
              <div className="px-3 py-1 bg-cyber-dark/80 border border-gray-800 rounded">#CodingService</div>
              <div className="px-3 py-1 bg-cyber-dark/80 border border-gray-800 rounded">#PCOptimization</div>
            </motion.div>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => handleScrollTo('courses')}
                className="group relative px-8 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-lg font-tech text-xl font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(189,0,255,0.6)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Courses Dekhein</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleWhatsApp}
                className="group relative px-8 py-4 bg-cyber-dark border border-cyber-green/50 hover:border-cyber-green rounded-lg font-tech text-xl font-bold uppercase tracking-wider text-cyber-green hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 text-cyber-green group-hover:scale-110 transition-transform" />
                <span>WhatsApp Par Sampark Karein</span>
              </button>
            </motion.div>

          </div>

          {/* Futuristic Interactive Cyber Graphic (Right 5 Cols) */}
          <div className="lg:col-span-5 flex justify-center items-center relative h-[400px] sm:h-[450px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="w-full h-full max-w-md relative flex items-center justify-center"
            >
              {/* Outer Pulsing Rings */}
              <div className="absolute inset-0 border border-cyber-blue/20 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none"></div>
              <div className="absolute inset-4 border border-dashed border-cyber-purple/20 rounded-full animate-[spin_20s_linear_infinite_reverse] pointer-events-none"></div>
              <div className="absolute inset-12 border border-cyber-green/10 rounded-full animate-[ping_3s_infinite] pointer-events-none"></div>

              {/* Hologram Box / Terminal Simulator */}
              <div className="w-full bg-cyber-dark/80 backdrop-blur-md rounded-xl border border-cyber-blue/40 shadow-[0_0_40px_rgba(0,240,255,0.15)] overflow-hidden relative flex flex-col h-80 z-20">
                
                {/* Simulated Window Frame Header */}
                <div className="px-4 py-2 bg-cyber-black/90 border-b border-cyber-blue/30 flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-3 h-3 rounded-full bg-cyber-red/80"></span>
                    <span className="w-3 h-3 rounded-full bg-cyber-yellow/80"></span>
                    <span className="w-3 h-3 rounded-full bg-cyber-green/80"></span>
                  </div>
                  <div className="font-mono text-[10px] text-cyber-blue/70 flex items-center space-x-1">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>FTY_ROOT@SECURE_LAB:~</span>
                  </div>
                  <div className="w-12"></div>
                </div>

                {/* Simulated Output Lines */}
                <div className="p-4 flex-1 font-mono text-[11px] sm:text-xs text-left overflow-y-auto space-y-2 select-none">
                  <div className="text-gray-500">// INITIALIZING FUTURE TECH CORE ENGINE</div>
                  <div className="flex items-center space-x-1">
                    <span className="text-cyber-green">❯</span>
                    <span className="text-white font-semibold">npm start --f-yash-edu</span>
                  </div>
                  <div className="text-cyber-blue">✓ Core server listening on port 3000</div>
                  <div className="text-cyber-purple">✓ Secure database node: active [OK]</div>
                  <div className="text-cyber-yellow">⚠ Attention: Firewall security set to maximum</div>
                  
                  {/* Glowing Hacker Block */}
                  <div className="p-2.5 rounded bg-cyber-black/80 border border-cyber-blue/20 mt-2 space-y-1 relative">
                    <div className="absolute top-1 right-1.5 flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></span>
                      <span className="text-[8px] text-cyber-green uppercase font-bold">SECURE_TUNNEL</span>
                    </div>
                    <div className="text-[10px] text-gray-400">CURRICULUM_LOAD:</div>
                    <div className="text-cyber-blue font-bold">➔ HACKING_DEFENCE.sh - COMPILING...</div>
                    <div className="text-cyber-green">➔ REACT_FULL_STACK_DEV.json - READY</div>
                  </div>

                  <div className="flex items-center space-x-1 pt-1">
                    <span className="text-cyber-blue">❯</span>
                    <span className="text-white animate-pulse">■</span>
                  </div>
                </div>

                {/* Terminal Footer Info */}
                <div className="bg-cyber-black/90 border-t border-cyber-blue/30 px-4 py-2 flex items-center justify-between font-mono text-[9px] text-gray-500">
                  <div className="flex items-center space-x-1 text-cyber-green">
                    <Shield className="w-3 h-3 text-cyber-green animate-pulse" />
                    <span>SECURE CONSOLE</span>
                  </div>
                  <span>LATENCY: 12MS</span>
                </div>
              </div>

              {/* Floating Tech Widgets */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 bg-cyber-dark/90 border border-cyber-purple/40 p-3 rounded-lg shadow-lg flex items-center space-x-3 z-30"
              >
                <div className="w-8 h-8 rounded bg-cyber-purple/20 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-cyber-purple" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] font-mono text-gray-400 leading-none">LAB_CPU</p>
                  <p className="text-sm font-tech font-bold text-cyber-purple leading-none mt-1">94.8% SYSTEM</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-cyber-dark/90 border border-cyber-green/40 p-3 rounded-lg shadow-lg flex items-center space-x-3 z-30"
              >
                <div className="w-8 h-8 rounded bg-cyber-green/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyber-green" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] font-mono text-gray-400 leading-none">PRACTICAL_HOURS</p>
                  <p className="text-sm font-tech font-bold text-cyber-green leading-none mt-1">100% LIVE PRACTICE</p>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
