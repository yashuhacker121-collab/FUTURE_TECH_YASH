import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Play, CheckCircle, AlertTriangle, RefreshCw, Send, HelpCircle } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'success' | 'warning' | 'error' | 'header';
}

export default function CyberTerminal() {
  const [activeTab, setActiveTab] = useState<'terminal' | 'quiz'>('terminal');
  const [command, setCommand] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>([
    { text: 'Future Tech Yash [Version 2.0.26]', type: 'header' },
    { text: 'Type "help" to view list of available custom commands.', type: 'output' },
    { text: '', type: 'output' }
  ]);
  
  // Interactive Quiz State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<string | null>(null);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // Terminal commands handling
  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = command.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...terminalHistory, { text: `❯ ${command}`, type: 'input' as const }];
    setCommand('');

    setTimeout(() => {
      let response: TerminalLine[] = [];

      switch (cmd) {
        case 'help':
          response = [
            { text: 'Available Custom Cyber-Commands:', type: 'header' },
            { text: '  help       - Display this assistance list', type: 'output' },
            { text: '  ls         - List all services and course catalogs', type: 'output' },
            { text: '  hack-test  - Run deep cyber vulnerability check (Educational Simulation)', type: 'warning' },
            { text: '  pc-speed   - Run quick system diagnostic performance check', type: 'success' },
            { text: '  about      - Display information about Future Tech Yash brand', type: 'output' },
            { text: '  clear      - Clear terminal screen history', type: 'output' }
          ];
          break;

        case 'clear':
          setTerminalHistory([]);
          return;

        case 'ls':
          response = [
            { text: '✦ AVAILABLE COURSE CATALOG (Hinglish):', type: 'header' },
            { text: '  1. Ethical Hacking & PenTesting Course (₹5,999) - learn cyber security and safety', type: 'output' },
            { text: '  2. Programming Languages (₹5,999) - Python, Java, C++, JS, HTML, CSS', type: 'output' },
            { text: '  3. Web Development Full Stack (₹5,999) - React, Node, SQL, Mongo', type: 'output' },
            { text: '  4. Cyber Security Course (₹5,999) - System firewalls and network defense', type: 'output' },
            { text: '  5. Kali Linux Mastery (₹2,999) - CLI and tools from scratch', type: 'output' },
            { text: '  6. Machine Learning Course (₹2,999) - Python data science and neural models', type: 'output' },
            { text: '✦ CHANNELS & SERVICES:', type: 'header' },
            { text: '  - PC Optimization (₹999) | Song Banwana (₹399) | Account Recovery Help (₹599)', type: 'output' },
            { text: '  - Cyber Fraud Urgent Help (Direct Call: 946824497)', type: 'error' }
          ];
          break;

        case 'about':
          response = [
            { text: 'FUTURE TECH YASH - "Skill Seekhiye, Career Banaiye!"', type: 'header' },
            { text: 'We offer specialized, legal cyber training, system optimization audits, and code solutions designed to accelerate tech careers across India.',
            type: 'output'
          },
          { text: 'Founder / Head Coach: Yash', type: 'success' },
          { text: 'Contact Hotline: 946824497 (Call/WhatsApp for booking enquiries)', type: 'warning' }
        ];
        break;

        case 'pc-speed':
          setTerminalHistory([...newHistory, { text: '⚙ RUNNING SYSTEM SPEED ANALYSIS...', type: 'warning' }]);
          
          let secondsPassed = 0;
          const interval = setInterval(() => {
            secondsPassed++;
            if (secondsPassed === 1) {
              setTerminalHistory(prev => [...prev, { text: '  ↳ Checking Virtual Memory Pages... [OK]', type: 'output' }]);
            } else if (secondsPassed === 2) {
              setTerminalHistory(prev => [...prev, { text: '  ↳ Analyzing Registry bloat... 128 cache items found', type: 'warning' }]);
            } else if (secondsPassed === 3) {
              setTerminalHistory(prev => [...prev, 
                { text: '  ↳ Cleaning RAM buffers... Freed up 2.4 GB', type: 'success' },
                { text: '✔ PC DIAGNOSTIC STATUS COMPLETE', type: 'success' },
                { text: '💡 Recommendation: Slow or laggy PC ko optimize karne ke liye, hamari "PC Optimization" service (₹999) ka use karein. WhatsApp us at 946824497.', type: 'header' }
              ]);
              clearInterval(interval);
            }
          }, 800);
          return;

        case 'hack-test':
          setTerminalHistory([...newHistory, { text: '🛡 INITIALIZING LEGAL CYBER VULNERABILITY SIMULATOR...', type: 'error' }]);
          
          let hackSteps = 0;
          const hackInterval = setInterval(() => {
            hackSteps++;
            if (hackSteps === 1) {
              setTerminalHistory(prev => [...prev, { text: '  ↳ Checking browser exposure metrics... Done.', type: 'output' }]);
            } else if (hackSteps === 2) {
              setTerminalHistory(prev => [...prev, { text: '  ↳ Port scan check: Simulated firewall check on active nodes... [PASS]', type: 'success' }]);
            } else if (hackSteps === 3) {
              setTerminalHistory(prev => [...prev, { text: '  ⚠️ WARNING: Web data trails and tracker packets found. Your local location coordinates could be queried by unauthorized trackers.', type: 'warning' }]);
            } else if (hackSteps === 4) {
              setTerminalHistory(prev => [...prev, 
                { text: '✔ SIMULATION FINISHED. Threat Level: MEDIUM.', type: 'error' },
                { text: '💡 Cyber safety aur Ethical Hacking seekhna har ek professional ke liye zaroori hai. Hamara "Ethical Hacking Course" (₹5,999) seekhein aur apne system ko completely secure banana seekhein!', type: 'header' }
              ]);
              clearInterval(hackInterval);
            }
          }, 800);
          return;

        default:
          response = [
            { text: `bash: command not found: ${cmd}`, type: 'error' },
            { text: 'Type "help" to see valid commands.', type: 'output' }
          ];
      }

      setTerminalHistory(prev => [...prev, ...response]);
    }, 200);
  };

  // Interactive Quiz Data
  const quizQuestions = [
    {
      question: 'Q1: Aapka main goal kya hai?',
      options: [
        { text: 'Mujhe coding seekh kar high-paying job chahiye', value: 'coding' },
        { text: 'Mujhe system security, networks aur legal hacking seekhni hai', value: 'hacking' },
        { text: 'Mera slow PC bohot tang kar raha hai, speed badhani hai', value: 'pc' },
        { text: 'Mere locked accounts recover karne hain ya custom audio tracks chahiye', value: 'services' }
      ]
    },
    {
      question: 'Q2: Coding ya technology ka pehle kitna experience hai?',
      options: [
        { text: 'Bilkul zero background, basic se shuruaat karni hai', value: 'beginner' },
        { text: 'Thoda bohot basic pta hai, par expert banna hai', value: 'intermediate' },
        { text: 'Professional projects banane hain', value: 'advanced' }
      ]
    },
    {
      question: 'Q3: Aap kis medium mein study karna chahte hain?',
      options: [
        { text: 'Easy Hindi/Hinglish practical video classes', value: 'hinglish' },
        { text: 'Direct experts se technical help and guide calls', value: 'direct' }
      ]
    }
  ];

  const handleQuizAnswer = (val: string) => {
    const nextAnswers = [...answers, val];
    setAnswers(nextAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate Recommendation based on answers[0]
      const primaryGoal = nextAnswers[0];
      let recommendation = '';
      if (primaryGoal === 'coding') {
        recommendation = 'Web Development Course (₹5,999) & Programming Languages Training (₹5,999)';
      } else if (primaryGoal === 'hacking') {
        recommendation = 'Ethical Hacking Course (₹5,999) & Kali Linux Course (₹2,999)';
      } else if (primaryGoal === 'pc') {
        recommendation = 'PC Optimization Service (₹999)';
      } else {
        recommendation = 'Account Recovery Help (₹599) or Song Banwana (₹399)';
      }
      setQuizResult(recommendation);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizResult(null);
  };

  const handleQuizBooking = () => {
    const text = encodeURIComponent(`Hi Yash, Maine website ka Skill Quiz diya aur mujhe ${quizResult} suggest hua. Mujhe isme register karna hai.`);
    window.open(`https://wa.me/91946824497?text=${text}`, '_blank');
  };

  return (
    <section className="py-12 bg-cyber-black relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Title area */}
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-white uppercase inline-flex items-center space-x-2">
            <Terminal className="text-cyber-blue w-6 sm:w-8 h-6 sm:h-8 animate-pulse" />
            <span>INTERACTIVE CYBER ZONE</span>
          </h2>
          <p className="text-xs sm:text-sm font-mono text-gray-400 mt-2">
            Simulated interactive commands run karke custom diagnostics seekhein ya career finder quiz khelain!
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-cyber-blue/30 mb-6 bg-cyber-dark/40 rounded-t-lg p-1 max-w-sm mx-auto">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`flex-1 py-2 text-center font-tech text-base sm:text-lg font-bold tracking-wider uppercase rounded-md transition-all duration-300 ${
              activeTab === 'terminal'
                ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Terminal Simulator
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex-1 py-2 text-center font-tech text-base sm:text-lg font-bold tracking-wider uppercase rounded-md transition-all duration-300 ${
              activeTab === 'quiz'
                ? 'bg-gradient-to-r from-cyber-purple to-cyber-blue text-white shadow-[0_0_10px_rgba(189,0,255,0.3)]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Skill Finder Quiz
          </button>
        </div>

        {/* Console Container */}
        <div className="bg-cyber-dark border border-cyber-blue/40 rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.1)] overflow-hidden min-h-[380px] flex flex-col">
          
          {/* Header Bar */}
          <div className="px-4 py-2.5 bg-cyber-black border-b border-cyber-blue/25 flex items-center justify-between font-mono text-xs text-gray-500">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/70"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/70"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/70"></span>
            </div>
            <span className="text-cyber-blue/80 tracking-widest font-semibold">
              {activeTab === 'terminal' ? 'FTY-TERMINAL-SHELL v2.0' : 'CYBER-CAREER-DECISION-ENGINE'}
            </span>
            <div className="w-12"></div>
          </div>

          {/* Terminal View Content */}
          {activeTab === 'terminal' ? (
            <div className="flex-1 p-4 flex flex-col justify-between">
              
              {/* Output log */}
              <div className="flex-1 font-mono text-xs sm:text-sm text-left overflow-y-auto space-y-2 max-h-[300px] mb-4 pr-2">
                {terminalHistory.map((line, idx) => (
                  <div
                    key={idx}
                    className={`${
                      line.type === 'input'
                        ? 'text-white font-bold'
                        : line.type === 'header'
                        ? 'text-cyber-blue font-extrabold tracking-wide mt-2'
                        : line.type === 'success'
                        ? 'text-cyber-green'
                        : line.type === 'warning'
                        ? 'text-cyber-yellow'
                        : line.type === 'error'
                        ? 'text-cyber-red'
                        : 'text-gray-300'
                    }`}
                  >
                    {line.text}
                  </div>
                ))}
                <div ref={terminalEndRef} />
              </div>

              {/* Input Form */}
              <form onSubmit={handleCommandSubmit} className="flex items-center border-t border-cyber-blue/20 pt-3">
                <span className="text-cyber-blue font-mono text-base mr-2 select-none">❯</span>
                <input
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="Type 'help', 'ls', 'hack-test', 'pc-speed'..."
                  className="flex-1 bg-transparent border-none text-white font-mono text-sm focus:outline-none focus:ring-0 placeholder-gray-600"
                />
                <button
                  type="submit"
                  className="p-1.5 text-cyber-blue hover:text-white transition-colors cursor-pointer"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>
            </div>
          ) : (
            /* Quiz View Content */
            <div className="flex-1 p-6 flex flex-col justify-center items-center text-center">
              <AnimatePresence mode="wait">
                {!quizResult ? (
                  <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full max-w-md space-y-6"
                  >
                    {/* Question */}
                    <div>
                      <span className="font-mono text-xs text-cyber-purple font-extrabold uppercase tracking-widest block mb-1">
                        STEP {currentQuestion + 1} OF {quizQuestions.length}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold font-sans text-white">
                        {quizQuestions[currentQuestion].question}
                      </h3>
                    </div>

                    {/* Options list */}
                    <div className="space-y-3">
                      {quizQuestions[currentQuestion].options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuizAnswer(opt.value)}
                          className="w-full py-3 px-4 text-left font-tech text-base font-bold bg-cyber-black hover:bg-cyber-purple/10 border border-gray-800 hover:border-cyber-purple/60 rounded-lg text-gray-300 hover:text-white transition-all duration-300 flex items-center justify-between group cursor-pointer"
                        >
                          <span>{opt.text}</span>
                          <span className="w-5 h-5 rounded-full border border-gray-700 group-hover:border-cyber-purple flex items-center justify-center text-[10px] font-mono group-hover:bg-cyber-purple group-hover:text-white transition-colors">
                            {idx + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  /* Result screen */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md space-y-6"
                  >
                    <div className="w-16 h-16 bg-cyber-green/10 rounded-full border border-cyber-green flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <CheckCircle className="w-8 h-8 text-cyber-green" />
                    </div>
                    
                    <div>
                      <h3 className="font-tech text-2xl font-black tracking-wider text-cyber-green uppercase">
                        QUIZ CALCULATION COMPLETE!
                      </h3>
                      <p className="text-xs font-mono text-gray-400 mt-1 uppercase tracking-widest">
                        Aapke interests ke anusaar recommendations:
                      </p>
                    </div>

                    <div className="p-4 bg-cyber-black/80 border border-cyber-blue/30 rounded-lg shadow-inner">
                      <p className="font-display text-sm text-cyber-blue font-bold">Recommended Tech Program:</p>
                      <p className="font-sans text-base sm:text-lg font-black text-white mt-1 leading-tight">{quizResult}</p>
                    </div>

                    <p className="text-xs text-gray-400 font-sans max-w-sm">
                      Aap direct is course ke bare mein Yash sir se baat kar sakte hain aur immediate discounts paa sakte hain.
                    </p>

                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={resetQuiz}
                        className="flex-1 py-3 bg-transparent border border-gray-700 hover:border-gray-500 rounded-lg text-sm text-gray-300 hover:text-white font-mono uppercase transition-colors cursor-pointer"
                      >
                        Retake Quiz
                      </button>
                      <button
                        onClick={handleQuizBooking}
                        className="flex-1 py-3 bg-gradient-to-r from-cyber-green to-emerald-600 hover:brightness-110 rounded-lg text-sm text-white font-bold font-tech uppercase tracking-wider transition-transform cursor-pointer"
                      >
                        WhatsApp Booking
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
