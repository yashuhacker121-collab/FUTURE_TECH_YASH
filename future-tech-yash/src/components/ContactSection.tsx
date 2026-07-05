import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, MessageSquare, Send, Check, ShieldAlert, 
  Instagram, Youtube, SendToBack, Globe, Mail, Landmark
} from 'lucide-react';
import { COURSES_DATA } from '../data';

const webOwnerImg = new URL('../assets/images/cyber_hacking_workstation_1783252625345.jpg', import.meta.url).href;

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    courseId: COURSES_DATA[2].id, // Default to programming language
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const selectedCourse = COURSES_DATA.find(c => c.id === formData.courseId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Kripya apna Naam aur Phone number zaroor likhein!");
      return;
    }
    setIsSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const courseTitle = selectedCourse ? selectedCourse.title : 'General Enquiry';
    const text = encodeURIComponent(
      `Hi Future Tech Yash!\nMera naam: ${formData.name}\nPhone: ${formData.phone}\nInterested in: ${courseTitle}\nMessage: ${formData.message || 'No additional message'}\n\nKripya mujhe is course ki billing and joining process send karein!`
    );
    window.open(`https://wa.me/919468244997?text=${text}`, '_blank');
  };

  const handleGeneralWhatsApp = () => {
    const text = encodeURIComponent("Hi Future Tech Yash, Mujhe aapke tech courses and custom digital services ke baare mein help chahiye.");
    window.open(`https://wa.me/919468244997?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-cyber-black relative overflow-hidden border-t border-gray-900">
      {/* Decorative background grid and flares */}
      <div className="absolute inset-0 cyber-grid-bg opacity-15 pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-cyber-blue/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full bg-cyber-purple/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-cyber-blue/10 border border-cyber-blue/30 rounded px-3 py-1 mb-4"
          >
            <Phone className="w-4 h-4 text-cyber-blue" />
            <span className="font-mono text-xs text-cyber-blue font-bold tracking-widest uppercase">
              SECURE SECURE COMMUNICATION CHANNELS
            </span>
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wider uppercase">
            Hamein <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Sampark Karein</span>
          </h2>
          <p className="text-gray-400 mt-4 text-sm sm:text-base font-sans">
            Koi bhi inquiry ho, niche diye form ko fill karein ya humse direct call aur WhatsApp ke zariye baatchit karein.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Information & QR Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Quick Helpline widget */}
            <div className="p-6 bg-cyber-dark/80 rounded-xl border border-cyber-blue/30 shadow-[0_0_20px_rgba(0,240,255,0.05)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-blue/5 rounded-full blur-xl"></div>
              
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-green animate-pulse"></span>
                <span>Direct Live Support Helpline</span>
              </h3>
              
              <div className="space-y-4 font-sans">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-cyber-blue" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono">CALL / ENQUIRY PHONE</p>
                    <a href="tel:9468244997" className="text-lg font-bold text-white hover:text-cyber-blue transition-colors">
                      +91 94682 44997
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded bg-cyber-green/10 border border-cyber-green/30 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-cyber-green" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-mono">WHATSAPP CHAT</p>
                    <button 
                      onClick={handleGeneralWhatsApp} 
                      className="text-lg font-bold text-white hover:text-cyber-green transition-colors cursor-pointer text-left"
                    >
                      9468244997 (Yash Sir)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Web Owner profile card */}
            <div className="p-6 bg-cyber-dark/80 rounded-xl border border-cyber-blue/30 shadow-[0_0_20px_rgba(0,240,255,0.05)] text-center space-y-4">
              <h4 className="font-tech text-xl font-bold tracking-wider text-cyber-blue uppercase">
                ✦ Web Owner of FUTURE TECH YASH
              </h4>
              
              {/* Web Owner Image Card */}
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-cyber-blue/30 shadow-[0_0_15px_rgba(0,240,255,0.15)] group">
                <div className="absolute inset-0 bg-cyber-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"></div>
                <img 
                  id="web-owner-image"
                  src={webOwnerImg} 
                  alt="Web Owner of FUTURE TECH YASH" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1">
                <p className="font-display text-lg font-bold text-white tracking-wide uppercase">
                  YASH SIR
                </p>
                <span className="font-mono text-[10px] text-cyber-blue font-bold tracking-widest block uppercase animate-pulse">
                  // WEB OWNER OF FUTURE TECH YASH
                </span>
              </div>
              
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Yash Sir ke guidance mein cyber security, ethical hacking, aur dynamic web development languages seekhein aur tech field mein expert banein.
              </p>
            </div>

            {/* Social Media Link Icons */}
            <div className="space-y-3">
              <h4 className="font-mono text-xs text-gray-500 uppercase tracking-widest">Connect with us on Socials</h4>
              <div className="flex space-x-3">
                {[
                  { icon: Instagram, url: 'https://www.instagram.com/p/DaaVv-WGh2U/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==', color: 'hover:text-pink-500 hover:border-pink-500/50 hover:bg-pink-500/10' },
                  { icon: Youtube, url: 'https://youtube.com/@futuretechyash777?si=IapdGTAigtWLzoNs', color: 'hover:text-red-500 hover:border-red-500/50 hover:bg-red-500/10' },
                  { icon: MessageSquare, url: 'https://t.me/c/3906556134/3', color: 'hover:text-sky-400 hover:border-sky-400/50 hover:bg-sky-400/10' }
                ].map((social, idx) => {
                  const SocialIcon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded bg-cyber-dark border border-gray-800 flex items-center justify-center text-gray-400 transition-all duration-300 ${social.color}`}
                    >
                      <SocialIcon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Side: Contact Form (7 Cols) */}
          <div className="lg:col-span-7 bg-cyber-dark/80 backdrop-blur-md rounded-xl border border-gray-800/80 p-6 sm:p-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                /* Interactive Form input view */
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider pb-3 border-b border-gray-800">
                    ADMISSION & INQUIRY FORM
                  </h3>

                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="font-tech text-base font-bold text-gray-300 uppercase tracking-wide block">
                      Aapka Naam (Full Name) *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Mera naam..."
                      className="w-full bg-cyber-black border border-gray-800 focus:border-cyber-blue rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyber-blue placeholder-gray-700 transition-all font-sans"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="font-tech text-base font-bold text-gray-300 uppercase tracking-wide block">
                      Aapka Phone / WhatsApp Number *
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="98765 XXXXX..."
                      className="w-full bg-cyber-black border border-gray-800 focus:border-cyber-blue rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyber-blue placeholder-gray-700 transition-all font-sans"
                    />
                  </div>

                  {/* Course dropdown selection */}
                  <div className="space-y-2">
                    <label className="font-tech text-base font-bold text-gray-300 uppercase tracking-wide block">
                      Course / Service Interested In
                    </label>
                    <select
                      id="contact-course-select"
                      name="courseId"
                      value={formData.courseId}
                      onChange={handleChange}
                      className="w-full bg-cyber-black border border-gray-800 focus:border-cyber-blue rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyber-blue transition-all font-sans"
                    >
                      {COURSES_DATA.map((course) => (
                        <option key={course.id} value={course.id} className="bg-cyber-dark text-white">
                          {course.title} ({course.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message textarea */}
                  <div className="space-y-2">
                    <label className="font-tech text-base font-bold text-gray-300 uppercase tracking-wide block">
                      Koi vishesh sandesh (Optional Message)
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Kuch aur jaankari likhein..."
                      className="w-full bg-cyber-black border border-gray-800 focus:border-cyber-blue rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyber-blue placeholder-gray-700 transition-all font-sans"
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple hover:brightness-110 text-white rounded-lg font-tech text-xl font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-[1.01] flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Send className="w-5 h-5" />
                      <span>Form Submit Karein</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={handleGeneralWhatsApp}
                      className="py-4 px-6 bg-cyber-black hover:bg-cyber-green/10 text-cyber-green border border-cyber-green/40 hover:border-cyber-green rounded-lg font-tech text-lg font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <MessageSquare className="w-5 h-5" />
                      <span>Direct WhatsApp</span>
                    </button>
                  </div>

                </motion.form>
              ) : (
                /* Success Receipt view with checkout options */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-8"
                >
                  <div className="w-16 h-16 bg-cyber-green/10 rounded-full border border-cyber-green flex items-center justify-center mx-auto animate-bounce">
                    <Check className="w-10 h-10 text-cyber-green" />
                  </div>

                  <div>
                    <h3 className="font-tech text-2xl sm:text-3xl font-black text-cyber-green uppercase tracking-wider">
                      FORM SUBMITTED SUCCESSFULLY!
                    </h3>
                    <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">
                      Aapka verification confirmation receipt tyar hai.
                    </p>
                  </div>

                  {/* Simulated interactive receipt */}
                  <div className="p-5 bg-cyber-black rounded-lg border border-gray-800/80 text-left space-y-3 font-mono text-xs max-w-md mx-auto">
                    <div className="border-b border-dashed border-gray-800 pb-2 flex justify-between">
                      <span className="text-gray-500">STUDENT NAME:</span>
                      <span className="text-white font-bold">{formData.name}</span>
                    </div>
                    <div className="border-b border-dashed border-gray-800 pb-2 flex justify-between">
                      <span className="text-gray-500">PHONE CODE:</span>
                      <span className="text-white font-bold">{formData.phone}</span>
                    </div>
                    <div className="border-b border-dashed border-gray-800 pb-2 flex justify-between">
                      <span className="text-gray-500">SELECTED ITEM:</span>
                      <span className="text-cyber-blue font-bold">{selectedCourse?.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">TOTAL PRICE:</span>
                      <span className="text-cyber-green font-bold">{selectedCourse?.price}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-400 font-sans max-w-sm mx-auto">
                    Admission and queries fast processing ke liye click karke humse WhatsApp par directly connect karein.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 max-w-md mx-auto">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="py-3.5 px-6 bg-transparent border border-gray-700 hover:border-gray-500 text-gray-400 hover:text-white rounded-lg text-sm font-mono uppercase transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                    
                    <button
                      onClick={handleWhatsAppDirect}
                      className="flex-1 py-3.5 bg-cyber-green hover:brightness-110 text-cyber-black rounded-lg font-tech text-lg font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <MessageSquare className="w-5 h-5 text-cyber-black" />
                      <span>WhatsApp Par Register Karein</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
