export interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  isCustomPrice: boolean;
  category: 'course' | 'service' | 'fraud-help';
  iconName: string;
  features: string[];
  duration?: string;
  glowColor: 'blue' | 'purple' | 'green' | 'orange' | 'red';
  accentColor: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TerminalCommandResponse {
  output: string[];
  status: 'success' | 'warning' | 'info' | 'error';
}
