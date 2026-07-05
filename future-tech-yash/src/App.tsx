import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CyberTerminal from './components/CyberTerminal';
import CoursesSection from './components/CoursesSection';
import WhyChooseUs from './components/WhyChooseUs';
import AboutFAQ from './components/AboutFAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { ShieldCheck, Sparkles, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-black text-white overflow-x-hidden font-sans selection:bg-cyber-blue selection:text-cyber-black antialiased">
      
      {/* Universal Floating Cyber Ticker */}
      <div className="bg-cyber-dark/95 border-b border-cyber-blue/20 py-2.5 overflow-hidden relative z-40">
        <div className="flex animate-[scroll_40s_linear_infinite] whitespace-nowrap space-x-12 text-xs font-mono tracking-widest text-cyber-blue select-none uppercase">
          <div className="flex items-center space-x-2 shrink-0">
            <ShieldCheck className="w-4 h-4 text-cyber-green" />
            <span>100% Legal & Ethical Training Framework Active</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <Terminal className="w-4 h-4 text-cyber-blue" />
            <span>Latest Batches Now Enrolling: Python, Ethical Hacking, Kali Linux, Web Development</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <Sparkles className="w-4 h-4 text-cyber-purple animate-pulse" />
            <span>Sab Kuch Digital, Sab Kuch Possible!</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0 text-cyber-green font-bold">
            <span>📞 Call / WhatsApp Admission Support: 9468244997</span>
          </div>
          
          {/* Duplicate to prevent white gap during marquee scroll */}
          <div className="flex items-center space-x-2 shrink-0">
            <ShieldCheck className="w-4 h-4 text-cyber-green" />
            <span>100% Legal & Ethical Training Framework Active</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <Terminal className="w-4 h-4 text-cyber-blue" />
            <span>Latest Batches Now Enrolling: Python, Ethical Hacking, Kali Linux, Web Development</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <Sparkles className="w-4 h-4 text-cyber-purple animate-pulse" />
            <span>Sab Kuch Digital, Sab Kuch Possible!</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0 text-cyber-green font-bold">
            <span>📞 Call / WhatsApp Admission Support: 9468244997</span>
          </div>
        </div>
      </div>

      {/* Primary Sticky Header Menu */}
      <Navbar />

      {/* Main Dynamic Sections Container */}
      <main>
        {/* Futuristic Hero Header Section */}
        <Hero />

        {/* Dynamic Simulated Cyber Terminal & Diagnostic Quiz Zone */}
        <CyberTerminal />

        {/* Filterable Products & Services Catalog */}
        <CoursesSection />

        {/* Trust, Statistics & Ethical note Banner */}
        <WhyChooseUs />

        {/* Detailed FAQ Accorion & Custom Brand Bio */}
        <AboutFAQ />

        {/* Admission Booking Form & WhatsApp direct gateway */}
        <ContactSection />
      </main>

      {/* Minimalistic Signature Footer */}
      <Footer />
    </div>
  );
}

