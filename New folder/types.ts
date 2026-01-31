
export interface InvestmentFund {
  name: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  perf1yr: string;
  perf5yr: string;
  history: number[]; // Yearly percentage growth over 5 years
  strategy: string; // Brief description of strategy and objectives
}

export interface InsuranceProduct {
  id: string;
  name: string;
  category: 'Protection' | 'Investment' | 'Health' | 'Family';
  description: string;
  benefits: string[];
  tagline: string;
  image: string;
  investmentFunds?: InvestmentFund[];
}

export interface UserProfile {
  name: string;
  role: string;
  school: string;
  tenure: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
