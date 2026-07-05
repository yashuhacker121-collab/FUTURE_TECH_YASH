import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Music, ShieldAlert, CodeXml, Globe, Terminal, 
  ShieldCheck, Smartphone, Cpu, Zap, BrainCircuit, Layers, 
  PhoneCall, Star, ArrowUpRight, HelpCircle, AlertCircle
} from 'lucide-react';
import { COURSES_DATA } from '../data';
import { Course } from '../types';

// Map icon strings to Lucide components for absolute safety and direct ESM bundle compatibility
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Music,
  ShieldAlert,
  CodeXml,
  Globe,
  Terminal,
  ShieldCheck,
  Smartphone,
  Cpu,
  Zap,
  BrainCircuit,
  Layers,
  PhoneCall
};

export default function CoursesSection() {
  const [filter, setFilter] = useState<'all' | 'course' | 'service' | 'fraud-help'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering & Search
  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesCategory = filter === 'all' || course.category === filter;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getGlowStyles = (color: Course['glowColor']) => {
    switch (color) {
      case 'blue': return 'border-cyber-blue/30 shadow-[0_0_15px_rgba(0,240,255,0.15)] focus-within:border-cyber-blue hover:border-cyber-blue';
      case 'purple': return 'border-cyber-purple/30 shadow-[0_0_15px_rgba(189,0,255,0.15)] focus-within:border-cyber-purple hover:border-cyber-purple';
      case 'green': return 'border-cyber-green/30 shadow-[0_0_15px_rgba(57,255,20,0.15)] focus-within:border-cyber-green hover:border-cyber-green';
      case 'orange': return 'border-cyber-orange/30 shadow-[0_0_15px_rgba(255,106,0,0.15)] focus-within:border-cyber-orange hover:border-cyber-orange';
      case 'red': return 'border-cyber-red/30 shadow-[0_0_15px_rgba(255,0,85,0.15)] focus-within:border-cyber-red hover:border-cyber-red';
      default: return 'border-cyber-blue/30 shadow-[0_0_15px_rgba(0,240,255,0.15)]';
    }
  };

  const getBadgeColor = (category: Course['category']) => {
    switch (category) {
      case 'course': return 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/30';
      case 'service': return 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30';
      case 'fraud-help': return 'bg-cyber-red/10 text-cyber-red border-cyber-red/30';
    }
  };

  const handleEnroll = (course: Course) => {
    // Scroll to contact form and fill it, or directly build prefilled WhatsApp message
    if (course.category === 'fraud-help') {
      window.open('tel:946824497', '_self');
    } else {
      const formCourseSelect = document.getElementById('contact-course-select') as HTMLSelectElement;
      if (formCourseSelect) {
        formCourseSelect.value = course.id;
        // Trigger select state update if custom handler is listening, but otherwise focus the contact section
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Fallback directly to whatsapp
        const text = encodeURIComponent(`Hi Future Tech Yash, Mujhe aapke "${course.title}" (${course.price}) mein interest hai. Please admission process batayein!`);
        window.open(`https://wa.me/91946824497?text=${text}`, '_blank');
      }
    }
  };

  return (
    <section id="courses" className="py-24 bg-cyber-dark relative overflow-hidden">
      {/* Visual Tech Background Overlays */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyber-black to-transparent"></div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cyber-black to-transparent"></div>
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-cyber-blue/10 border border-cyber-blue/30 rounded px-3 py-1 mb-4"
          >
            <ShieldCheck className="w-4 h-4 text-cyber-blue" />
            <span className="font-mono text-xs text-cyber-blue font-bold tracking-widest uppercase">
              ONLINE CATALOGS & SOLUTIONS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wider uppercase"
          >
            Courses & <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Digital Services</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-base sm:text-lg font-sans"
          >
            Aapki requirement ke mutabik best computer program chuniye. Sabhi courses complete practical practical hand-on projects ke sath aate hain.
          </motion.p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 pb-6 border-b border-gray-800">
          
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center">
            {[
              { id: 'all', label: 'All Catalog' },
              { id: 'course', label: 'Tech Courses' },
              { id: 'service', label: 'Expert Services' },
              { id: 'fraud-help', label: 'Fraud Help Care' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`py-2 px-5 font-tech text-base sm:text-lg font-bold tracking-wider uppercase rounded transition-all duration-300 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-cyber-blue text-cyber-black shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'bg-cyber-black text-gray-400 hover:text-white border border-gray-800 hover:border-cyber-blue/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Course ya service search karein..."
              className="w-full bg-cyber-black/80 border border-gray-800 rounded-lg py-3 pl-10 pr-4 text-sm text-white font-sans focus:outline-none focus:ring-1 focus:ring-cyber-blue placeholder-gray-600 focus:border-cyber-blue transition-all"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
          </div>

        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-16 bg-cyber-black/40 rounded-xl border border-dashed border-gray-800 max-w-md mx-auto">
            <AlertCircle className="w-12 h-12 text-cyber-yellow/60 mx-auto mb-4" />
            <h3 className="font-tech text-xl font-bold text-white uppercase">Result nahi mil paya</h3>
            <p className="text-sm text-gray-500 mt-1 font-sans">Aapke search keywords ke sath koi product match nahi hua. Kuch naya type karein.</p>
          </div>
        )}

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, index) => {
              const IconComponent = iconMap[course.iconName] || Terminal;
              return (
                <motion.div
                  layout
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`bg-cyber-card backdrop-blur-md rounded-xl border p-6 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl ${getGlowStyles(course.glowColor)}`}
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      {/* Course / Service Tag */}
                      <span className={`text-[10px] font-mono tracking-widest uppercase font-bold px-2.5 py-1 rounded border ${getBadgeColor(course.category)}`}>
                        {course.category === 'fraud-help' ? '⚠️ Urgent Help' : course.category}
                      </span>
                      {course.duration && (
                        <span className="text-[10px] font-mono text-gray-500">
                          Duration: {course.duration}
                        </span>
                      )}
                    </div>

                    {/* Title & Icon Header */}
                    <div className="flex items-start space-x-4 mb-4">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center border shrink-0 transition-transform duration-300 group-hover:scale-105"
                        style={{ 
                          backgroundColor: `${course.accentColor}10`,
                          borderColor: `${course.accentColor}50`,
                          boxShadow: `0 0 10px ${course.accentColor}15`
                        }}
                      >
                        <IconComponent className="w-6 h-6" style={{ color: course.accentColor }} />
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-cyber-blue transition-colors text-left">
                        {course.title}
                      </h3>
                    </div>

                    {/* Course Description */}
                    <p className="text-sm text-gray-400 mb-6 line-clamp-3 text-left leading-relaxed font-sans">
                      {course.description}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 mb-6 text-left border-t border-gray-800/60 pt-4">
                      {course.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs font-mono text-gray-300">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: course.accentColor }}></span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Price & Action */}
                  <div className="border-t border-gray-800/80 pt-4 mt-auto">
                    {course.category === 'fraud-help' ? (
                      /* Special layout for Cyber Fraud Help */
                      <div className="space-y-3">
                        <div className="text-left bg-cyber-red/10 border border-cyber-red/30 rounded p-3 text-cyber-red">
                          <p className="text-[10px] font-mono font-bold uppercase tracking-widest leading-none">Immediate Helpline:</p>
                          <a 
                            href="tel:946824497" 
                            className="text-xl font-display font-black tracking-wider block mt-1 hover:underline"
                          >
                            +91 94682 44971
                          </a>
                        </div>
                        <button
                          onClick={() => handleEnroll(course)}
                          className="w-full py-3 bg-cyber-red rounded font-tech font-bold uppercase tracking-wider text-white hover:brightness-110 shadow-[0_0_15px_rgba(255,0,85,0.25)] transition-all cursor-pointer flex items-center justify-center space-x-2 text-base"
                        >
                          <PhoneCall className="w-4 h-4 text-white animate-bounce" />
                          <span>Call Urgent Assist</span>
                        </button>
                      </div>
                    ) : (
                      /* Standard Course Price Card Row */
                      <div className="flex items-center justify-between gap-4">
                        <div className="text-left">
                          <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none">Starting at</p>
                          <span className="text-2xl font-tech font-black tracking-wider text-white">
                            {course.price}
                          </span>
                        </div>

                        <button
                          onClick={() => handleEnroll(course)}
                          className="px-5 py-2.5 rounded font-tech font-bold uppercase tracking-widest text-white transition-all cursor-pointer text-sm flex items-center space-x-1.5 group-hover:scale-[1.03]"
                          style={{
                            background: `linear-gradient(135deg, ${course.accentColor}e0, ${course.accentColor}80)`,
                            boxShadow: `0 0 15px ${course.accentColor}25`
                          }}
                        >
                          <span>{course.isCustomPrice ? 'Get Quote' : 'Enroll Now'}</span>
                          <ArrowUpRight className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    )}
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
