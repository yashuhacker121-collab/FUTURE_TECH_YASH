import { Course, FeatureCard, StatItem, FAQItem } from './types';

export const COURSES_DATA: Course[] = [
  {
    id: 'song-banwana',
    title: 'Song Banwana',
    description: 'Custom professional audio beats, background music, audio mixing aur personalized sound design aapki pasand ke anusaar.',
    price: '₹399',
    isCustomPrice: false,
    category: 'service',
    iconName: 'Music',
    features: ['Custom Beat Production', 'High Quality WAV/MP3', 'Professional Mixing', 'Social Media Use Allowed'],
    glowColor: 'blue',
    accentColor: '#00f0ff'
  },
  {
    id: 'account-recovery',
    title: 'Account Recovery Help',
    description: 'Aapke lost ya blocked social accounts ko recover karne ka legal aur safe tarika. Safe aur confidential guidelines.',
    price: '₹599',
    isCustomPrice: false,
    category: 'service',
    iconName: 'ShieldAlert',
    features: ['100% Secure & Private', 'Legal Guidelines', 'Zero Data Leak Risk', '24-Hour Express Support'],
    glowColor: 'purple',
    accentColor: '#bd00ff'
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages Training',
    description: 'Python, C++, Java, HTML, CSS, JavaScript aur anya programming languages ko shuruat se lekar advanced level tak seekhein.',
    price: '₹5,999',
    isCustomPrice: false,
    category: 'course',
    iconName: 'CodeXml',
    features: ['Python, C++, Java & JS', 'Scratch to Advanced Level', 'Practical Coding Exercises', 'Interactive Live doubt sessions'],
    duration: '3 Months',
    glowColor: 'green',
    accentColor: '#39ff14'
  },
  {
    id: 'web-development',
    title: 'Web Development Course',
    description: 'Responsive modern websites, frontend, backend servers, databases, aur professional portfolio projects banana seekhein.',
    price: '₹5,999',
    isCustomPrice: false,
    category: 'course',
    iconName: 'Globe',
    features: ['HTML5, CSS3, Tailwind CSS', 'React JS & NodeJS', 'Live Hosting Experience', 'Portfolio Project Guidance'],
    duration: '4 Months',
    glowColor: 'blue',
    accentColor: '#00f0ff'
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Course',
    description: 'Penetration testing, networks security, legal hacking standards aur bug bounty hunting bilkul ethical aur authorized tareeke se seekhein.',
    price: '₹5,999',
    isCustomPrice: false,
    category: 'course',
    iconName: 'Terminal',
    features: ['100% Ethical & Legal Training', 'Network Security Basics', 'Vulnerability Assessment', 'Certified Methodologies'],
    duration: '3 Months',
    glowColor: 'red',
    accentColor: '#ff0055'
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security Course',
    description: 'Digital threats, malware analysis, firewalls implementation, aur organization security protocols ko deeply samajhein.',
    price: '₹5,999',
    isCustomPrice: false,
    category: 'course',
    iconName: 'ShieldCheck',
    features: ['Malware Analysis & Defence', 'Firewall & Network Security', 'Identity & Access Management', 'Cyber Laws & Compliances'],
    duration: '3 Months',
    glowColor: 'purple',
    accentColor: '#bd00ff'
  },
  {
    id: 'mobile-app-dev',
    title: 'Mobile App Development',
    description: 'Custom Android aur iOS apps high performance ke sath build karwayein. Fast loading, elegant UI aur dynamic database features.',
    price: 'Custom Price',
    isCustomPrice: true,
    category: 'service',
    iconName: 'Smartphone',
    features: ['Flutter or React Native', 'Play Store Publishing', 'Custom API Integration', 'Highly Secure Backend'],
    glowColor: 'orange',
    accentColor: '#ff6a00'
  },
  {
    id: 'coding-services',
    title: 'Custom Coding Services',
    description: 'Aapke business ke liye custom software automation, Python bots, API integration, ya custom tools development.',
    price: 'Custom Price',
    isCustomPrice: true,
    category: 'service',
    iconName: 'Cpu',
    features: ['Custom Script Development', 'Workflow Automation', 'API & Integration Support', 'Code Optimization & Debugging'],
    glowColor: 'blue',
    accentColor: '#00f0ff'
  },
  {
    id: 'pc-optimization',
    title: 'PC Optimization Services',
    description: 'Slow computers ko fast karein, unwanted junk files remove karein, gaming settings optimize karein aur performance boost karein.',
    price: '₹999',
    isCustomPrice: false,
    category: 'service',
    iconName: 'Zap',
    features: ['Speed Improvement (2x Fast)', 'Virus & Junk Cleaning', 'Gaming FPS Optimization', 'Hardware Advice & Analysis'],
    glowColor: 'green',
    accentColor: '#39ff14'
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning Course',
    description: 'Data science pipeline, model training, linear regression, neural networks aur machine learning core algorithms seekhein.',
    price: '₹2,999',
    isCustomPrice: false,
    category: 'course',
    iconName: 'BrainCircuit',
    features: ['Python for Data Science', 'Supervised & Unsupervised Learning', 'TensorFlow & Scikit-learn', 'Hands-on AI Projects'],
    duration: '2 Months',
    glowColor: 'orange',
    accentColor: '#ff6a00'
  },
  {
    id: 'kali-linux',
    title: 'Kali Linux Course',
    description: 'World\'s leading security OS Kali Linux ka absolute professional setup, terminal commands aur essential tools mastery.',
    price: '₹2,999',
    isCustomPrice: false,
    category: 'course',
    iconName: 'Layers',
    features: ['OS Installation & Config', 'Linux Command Line Mastery', 'Information Gathering Tools', 'Practical Lab Sessions'],
    duration: '1.5 Months',
    glowColor: 'red',
    accentColor: '#ff0055'
  },
  {
    id: 'cyber-fraud-help',
    title: 'Cyber Fraud Help Care',
    description: 'Agar aap kisi cyber fraud ya online scan ke shikar hue hain, toh bina darye humse direct contact karein. Hum aapko sahi raah dikhayenge.',
    price: '9468244997',
    isCustomPrice: false,
    category: 'fraud-help',
    iconName: 'PhoneCall',
    features: ['Immediate Response', 'Step-by-step Technical Help', 'Official Report Filing Guidance', 'Extremely Secure & Confidential'],
    glowColor: 'red',
    accentColor: '#ff0055'
  }
];

export const WHY_CHOOSE_US: FeatureCard[] = [
  {
    id: 'ethical-legal',
    title: '100% Ethical & Legal',
    description: 'Hamara har ek course aur service desh ke cyber kanoon (IT Act) ke antargat aur naitik (ethical) tareeqon par aadharit hai.',
    iconName: 'Scale',
    color: 'emerald'
  },
  {
    id: 'practical-learning',
    title: 'Practical Learning',
    description: 'Hum theory se zyada practical hands-on labs par focus karte hain, taaki aap real-world problems ko solve karna seekhein.',
    iconName: 'Terminal',
    color: 'cyan'
  },
  {
    id: 'career-support',
    title: 'Career Support',
    description: 'Course ke baad aapko portfolio building, resume review aur freelance opportunities ke liye experts se guidance di jaati hai.',
    iconName: 'Briefcase',
    color: 'violet'
  },
  {
    id: 'secure-trusted',
    title: 'Secure & Trusted',
    description: 'Aapka privacy aur data hamari pehli priority hai. Secure transaction aur completely confidential consultancy di jaati hai.',
    iconName: 'Lock',
    color: 'amber'
  }
];

export const STATS_DATA: StatItem[] = [
  { value: '5+', label: 'Years Experience', sublabel: 'In Tech Education' },
  { value: '1500+', label: 'Students Trained', sublabel: 'Across India' },
  { value: '98%', label: 'Satisfaction Rate', sublabel: 'Five-Star Feedback' },
  { value: '24/7', label: 'Support System', sublabel: 'Dedicated Call/Chat' }
];

export const FAQS_DATA: FAQItem[] = [
  {
    question: 'Kya ye courses online hain ya offline?',
    answer: 'Hamare sabhi courses digital format mein online provide kiye jaate hain. Aap apne flexible timing ke anusaar kabhi bhi, kahin se bhi lectures dekh sakte hain aur live sessions attend kar sakte hain.'
  },
  {
    question: 'Kya in courses ke liye coding background hona zaroori hai?',
    answer: 'Bilkul nahi! Hamare courses ko is tarah se design kiya gaya hai ki agar aapko computer ka basic knowledge bhi hai, toh bhi aap zero se advanced level tak seekh sakte hain.'
  },
  {
    question: 'Cyber Fraud help ke liye kya koi charges hain?',
    answer: 'Nahi, Cyber Fraud Help ke liye hum pehli primary consultation aur legal reporting guide karne ka koi charge nahi lete hain. Desh ko safe banana hamara dharam hai.'
  },
  {
    question: 'Mujhe course kaise milega aur payment kaise karni hai?',
    answer: 'Aap contact form ya WhatsApp link par click karke direct humse baat kar sakte hain. Payment secure online methods (UPI, Scanner) ke zariye hogi, jiske baad aapko turant student portal ka access mil jayega.'
  },
  {
    question: 'Kya Ethical Hacking seekhna legal hai?',
    answer: 'Haan, ethical hacking seekhna aur cybersecurity seekhna bilkul legal hai. Iska istemal hum system ko secure karne aur cyber attacks se bachane ke liye karte hain, jo ki ek highly demanded legal career field hai.'
  }
];
