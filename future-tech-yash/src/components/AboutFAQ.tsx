import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Award, Clock, ShieldCheck, HeartHandshake } from 'lucide-react';
import { FAQS_DATA } from '../data';

export default function AboutFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="about" className="py-24 bg-cyber-dark relative overflow-hidden border-t border-gray-900">
      {/* Glow Rings background */}
      <div className="absolute top-1/3 left-10 w-64 h-64 rounded-full bg-cyber-blue/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-64 h-64 rounded-full bg-cyber-purple/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Block: Detailed Brand Trust Narrative (5 Cols) */}
          <div className="lg:col-span-5 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-cyber-purple/10 border border-cyber-purple/30 rounded px-3 py-1"
            >
              <Award className="w-4 h-4 text-cyber-purple animate-pulse" />
              <span className="font-mono text-xs text-cyber-purple font-bold tracking-widest uppercase">
                ABOUT FUTURE TECH YASH
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl font-black text-white tracking-wider uppercase"
            >
              Learn Skills, <br />
              <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Build Your Tomorrow</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 font-sans text-base leading-relaxed"
            >
              <strong>Future Tech Yash</strong> ka ek hi lakshya hai - har ek aspiring programmer, hacker aur developer ko affordable aur high-quality tech skills sikhakar unhe market-ready banana.
            </motion.p>

            {/* Minor Trust Pillars block */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3 text-left">
                <div className="p-2 rounded bg-cyber-blue/10 border border-cyber-blue/20 shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-cyber-blue" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">Naitik (Ethical) Framework</h4>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">Hum cyber law standards ko strictly follow karte hain aur authorized guidelines par hi cyber education pradan karte hain.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-left">
                <div className="p-2 rounded bg-cyber-green/10 border border-cyber-green/20 shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-cyber-green" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">Flexible Timing & Access</h4>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">Lectures ko aap apne flexible timings ke anusaar explore kar sakte hain, custom query solve support ke sath.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-left">
                <div className="p-2 rounded bg-cyber-orange/10 border border-cyber-orange/20 shrink-0 mt-0.5">
                  <HeartHandshake className="w-5 h-5 text-cyber-orange" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">24/7 Dedicated Support</h4>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">Courses and technical troubleshooting ke liye hamari team humesha aapki seva mein tatpar hai.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: FAQ Accordion (7 Cols) */}
          <div className="lg:col-span-7 w-full text-left">
            <h3 className="font-tech text-2xl font-black text-white tracking-widest uppercase mb-8 pb-3 border-b border-gray-800">
              Frequently Asked Questions (FAQ)
            </h3>

            <div className="space-y-4">
              {FAQS_DATA.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={idx}
                    className="border border-gray-800 rounded-lg overflow-hidden transition-all duration-300 bg-cyber-black/40"
                    style={{
                      borderColor: isOpen ? 'rgba(0, 240, 255, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                      boxShadow: isOpen ? '0 0 15px rgba(0, 240, 255, 0.05)' : 'none'
                    }}
                  >
                    {/* Toggle Trigger Button */}
                    <button
                      onClick={() => toggleFAQ(idx)}
                      className="w-full py-4 px-5 text-left flex items-center justify-between font-sans font-bold text-sm sm:text-base text-gray-200 hover:text-white transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3 pr-4">
                        <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-cyber-blue' : 'text-gray-500'}`} />
                        <span>{faq.question}</span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-cyber-blue' : ''}`} />
                    </button>

                    {/* Answer content with sliding transition */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-sm text-gray-400 font-sans border-t border-gray-900 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
