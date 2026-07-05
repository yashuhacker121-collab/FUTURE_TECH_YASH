import React from 'react';
import { motion } from 'motion/react';
import { Scale, Terminal, Briefcase, Lock, Users, Clock, ShieldAlert, Cpu, HeartHandshake } from 'lucide-react';
import { WHY_CHOOSE_US, STATS_DATA } from '../data';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Scale,
  Terminal,
  Briefcase,
  Lock
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-cyber-black relative overflow-hidden">
      {/* Circuit lines decorative graphics */}
      <div className="absolute inset-0 cyber-grid-bg opacity-10 pointer-events-none"></div>
      <div className="absolute top-1/4 right-10 w-72 h-72 rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-10 w-72 h-72 rounded-full bg-cyber-green/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Why Choose Us Info (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-cyber-green/10 border border-cyber-green/30 rounded px-3 py-1 w-fit"
            >
              <HeartHandshake className="w-4 h-4 text-cyber-green animate-pulse" />
              <span className="font-mono text-xs text-cyber-green font-bold tracking-widest uppercase">
                TRUST & COMPLIANCE METRICS
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl font-black text-white tracking-wider uppercase leading-tight"
            >
              Why Choose <span className="bg-gradient-to-r from-cyber-green to-cyber-blue bg-clip-text text-transparent">Future Tech Yash</span>?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 font-sans text-base leading-relaxed"
            >
              Hum aapko industry-grade technology training aur technical services pradan karte hain, jo puri tarah se safe, legal, aur career-focused hain.
            </motion.p>

            {/* Statistics Dashboard Block */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-800/80">
              {STATS_DATA.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 bg-cyber-dark/60 rounded-lg border border-gray-900/60 text-left"
                >
                  <h3 className="font-tech text-3xl font-black tracking-wider text-cyber-blue leading-none">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-semibold text-white mt-1 leading-none">
                    {stat.label}
                  </p>
                  <p className="text-[11px] font-mono text-gray-500 mt-1 leading-none">
                    {stat.sublabel}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Block: Interactive Feature Cards (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((card, idx) => {
              const Icon = iconMap[card.iconName] || Terminal;
              const getColorGlow = (col: string) => {
                switch (col) {
                  case 'emerald': return 'border-cyber-green/20 group-hover:border-cyber-green/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.15)] bg-cyber-green/5';
                  case 'cyan': return 'border-cyber-blue/20 group-hover:border-cyber-blue/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] bg-cyber-blue/5';
                  case 'violet': return 'border-cyber-purple/20 group-hover:border-cyber-purple/50 hover:shadow-[0_0_20px_rgba(189,0,255,0.15)] bg-cyber-purple/5';
                  case 'amber': return 'border-cyber-orange/20 group-hover:border-cyber-orange/50 hover:shadow-[0_0_20px_rgba(255,106,0,0.15)] bg-cyber-orange/5';
                  default: return 'border-gray-800 hover:border-cyber-blue/50';
                }
              };
              const getIconColor = (col: string) => {
                switch (col) {
                  case 'emerald': return 'text-cyber-green';
                  case 'cyan': return 'text-cyber-blue';
                  case 'violet': return 'text-cyber-purple';
                  case 'amber': return 'text-cyber-orange';
                  default: return 'text-cyber-blue';
                }
              };

              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`p-6 rounded-xl border flex flex-col items-start text-left transition-all duration-300 group cursor-default ${getColorGlow(card.color)}`}
                >
                  <div className={`p-3 rounded-lg bg-cyber-black border border-gray-850 mb-4 transition-transform group-hover:scale-105 ${getIconColor(card.color)}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h4 className="font-display text-lg font-bold text-white tracking-wide group-hover:text-white transition-colors">
                    {card.title}
                  </h4>
                  
                  <p className="text-sm text-gray-400 mt-2 font-sans leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* 4. Important Note Banner Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 p-6 sm:p-8 bg-gradient-to-r from-cyber-dark to-cyber-black rounded-2xl border border-cyber-red/30 shadow-[0_0_25px_rgba(255,0,85,0.08)] text-center relative overflow-hidden"
        >
          {/* Animated decorative lines */}
          <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-cyber-red"></div>
          <div className="absolute top-0 bottom-0 right-0 w-1.5 bg-cyber-red"></div>
          
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
            <div className="p-3 bg-cyber-red/10 border border-cyber-red/30 rounded-full animate-pulse">
              <ShieldAlert className="w-8 h-8 text-cyber-red" />
            </div>

            <div className="text-center md:text-left space-y-2">
              <span className="font-mono text-xs text-cyber-red font-black tracking-widest uppercase block">
                IMPORTANT ETHICS WARNING
              </span>
              <p className="text-base sm:text-lg font-tech font-bold text-gray-200 leading-snug">
                “Sabhi courses aur services <span className="text-cyber-green uppercase">naitik (ethical) aur kanooni (legal)</span> tareeke se sikhaye aur pradan kiye jaate hain.”
              </p>
              <p className="text-sm font-sans text-gray-400 font-semibold italic">
                “Hamara uddeshya aapko skills sikhakar aapka career banana hai.”
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
