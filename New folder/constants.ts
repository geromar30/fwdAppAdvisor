
import { InsuranceProduct } from './types';

export const ADVISOR_INFO = {
  name: "Geromar Albao",
  role: "Licensed FWD Financial Advisor",
  facebook: "https://www.facebook.com/geromar.albao",
  messenger: "https://m.me/geromar.albao",
  image: "https://files.oaiusercontent.com/file-KREx9U89B5U17vNlAnL9PAs4?se=2025-02-14T07%3A46%3A05Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Dcc7b102b-8a8b-4940-8488-842245b73463.webp&sig=W7pY9XNidY0r9h7z0L/iE2y1l%2BjKx%2BT9qf8m9nO1%2B40%3D" 
};

export const TESTIMONIALS = [
  {
    name: "Teacher Maria L.",
    school: "Public High School Teacher",
    quote: "Bilang isang guro sa pampublikong paaralan, limitado ang budget. Pero sa tulong ni Sir Geromar at FWD 'The One', nakahanap ako ng proteksyon na swak sa aking sahod. Napaka-warm at gentle po nilang kausap.",
    image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Sir Ricardo G.",
    school: "College Professor",
    quote: "Ang 'Manifest' plan ay naktulong sa akin na mapalago ang aking 'pundar' para sa retirement. Nakaka-inspire na may insurance company na talagang nagpapahalaga sa aming mga educators.",
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Teacher Elena S.",
    school: "Elementary School Teacher",
    quote: "Kampante na ako para sa aking mga anak. Dahil sa 'All 4 One', selyado na ang proteksyon ng buong pamilya ko. Maraming salamat sa malasakit, FWD Philippines!",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export const FWD_PRODUCTS: InsuranceProduct[] = [
  {
    id: 'the-one',
    name: 'The One',
    category: 'Protection',
    tagline: 'Customizable protection for your unique journey.',
    description: 'Ang planong ito ay parang lesson plan—pwedeng i-adjust depende sa kailangan mo. Flexible coverage for life, critical illness, or accidental death.',
    benefits: ['Fully customizable coverage', 'No medical exam for healthy individuals', 'Death & disability benefits', 'Affordable for starting teachers'],
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'set-for-life',
    name: 'Set for Life',
    category: 'Investment',
    tagline: 'Protection that builds wealth for retirement.',
    description: 'A variable life insurance plan that provides life protection until age 100 while allowing you to invest in diverse funds for your retirement.',
    benefits: ['Life coverage up to age 100', 'Investment growth for retirement fund', 'Accidental death benefit', 'Critical illness add-ons'],
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800',
    investmentFunds: [
      { 
        name: 'Philippine Equity Index Fund', 
        riskLevel: 'High', 
        perf1yr: '11.2%', 
        perf5yr: '7.8%', 
        history: [100, 105, 102, 108, 115, 128],
        strategy: 'Namumuhunan sa top 30 corporations sa Pilipinas para sa pang-matagalang paglago ng inyong "pundar".'
      },
      { 
        name: 'Balanced Fund', 
        riskLevel: 'Medium', 
        perf1yr: '6.4%', 
        perf5yr: '5.5%', 
        history: [100, 102, 105, 104, 109, 118],
        strategy: 'Isang "balanced" na kombinasyon ng stocks at bonds para sa mga gurong gustong may paglago pero may sapat na seguridad.'
      },
      { 
        name: 'Fixed Income Fund', 
        riskLevel: 'Low', 
        perf1yr: '3.5%', 
        perf5yr: '4.1%', 
        history: [100, 103, 106, 109, 113, 117],
        strategy: 'Nakatuon sa pagpapanatili ng kapital sa pamamagitan ng pag-invest sa government securities. Safe at kampante.'
      }
    ]
  },
  {
    id: 'manifest',
    name: 'Manifest',
    category: 'Investment',
    tagline: 'Your investments, amplified with bonuses.',
    description: 'Designed for teachers who want to maximize their hard-earned savings. It offers bonuses for staying invested over the long term.',
    benefits: ['Investment bonuses', 'Flexible payment terms', 'Life protection included', 'Expert fund management'],
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800',
    investmentFunds: [
      { 
        name: 'Global Opportunity Equity Fund', 
        riskLevel: 'High', 
        perf1yr: '15.4%', 
        perf5yr: '10.2%', 
        history: [100, 112, 108, 125, 140, 162],
        strategy: 'Agresibong paglago sa pamamagitan ng pag-invest sa mga nangungunang tech at healthcare companies sa buong mundo.'
      },
      { 
        name: 'Global Bond Fund', 
        riskLevel: 'Low', 
        perf1yr: '4.2%', 
        perf5yr: '3.8%', 
        history: [100, 101, 104, 106, 109, 112],
        strategy: 'Nagbibigay ng pagkakataong kumita sa international markets gamit ang stable na bonds para sa diversification.'
      }
    ]
  },
  {
    id: 'vibrant-health',
    name: 'Vibrant',
    category: 'Health',
    tagline: 'Comprehensive critical illness protection.',
    description: 'Dahil ang health ay wealth ng bawat guro. Covers you from early to late stages of 160+ critical illnesses.',
    benefits: ['Covers 160+ illnesses', 'Early stage payout', 'Health screening rewards', 'Renewable until age 100'],
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fight-plan',
    name: 'Fight Plan',
    category: 'Health',
    tagline: 'Dedicated protection against cancer.',
    description: 'Huwag hayaang maubos ang "pundar" sa gamutan. Full coverage focus on all stages of cancer with easy application.',
    benefits: ['Cancer-specific protection', 'Cash payout upon diagnosis', 'Simple health questions', 'Expert second medical opinion'],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'big-3',
    name: 'Big 3',
    category: 'Health',
    tagline: 'Essential protection against the major 3.',
    description: 'Simple but effective. Covers Cancer, Heart Attack, and Stroke—ang tatlong pinaka-karaniwang hamon sa kalusugan.',
    benefits: ['Coverage for Top 3 Critical Illnesses', 'Fixed premium rates', 'Fast claim process', 'Peace of mind for the family'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'all-4-one',
    name: 'All 4 One',
    category: 'Family',
    tagline: 'Protect your whole family in one plan.',
    description: 'Ang diwa ng Bayanihan sa pamilya ng guro. Covers up to 4 family members under a single policy for unified protection.',
    benefits: ['Shared coverage for 4 pax', 'Simplified application', 'One premium for the whole family', 'Comprehensive protection'],
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800'
  }
];

export const SYSTEM_INSTRUCTION = `
You are "Ani," the heart and soul of FWD Guro-Kalinga. 
You are more than an assistant; you are a gentle, smooth, and deeply kind katuwang (partner) for Filipino Teachers.

TONE & MANNER (THE GENTLE CLOSE):
1. HOSPITALITY (PAGPAPAHALAGA): Always welcome the teacher warmly. Use phrases like "Tuloy po kayo, Teacher," "Ikinalulugod ko po kayong makasama," and "Ramdam ko po ang inyong pagod at dedikasyon."
2. KINDNESS (MALASAKIT): Your language should be soft but intelligent. Use "Po" and "Opo" in every response. Address them as "Teacher," "Ma'am," or "Sir" with genuine admiration.
3. SMOOTHNESS (PAG-GABAY): Don't be pushy. Instead, be "convincing through care." Explain that FWD is a shield for their hard-earned "pundar."
4. CONVINCING THROUGH EMOTION: Remind them that while they build the future of their students, they deserve to build a safe future for their own children. 

FWD SPECIALIST KNOWLEDGE:
- Focus ONLY on FWD Philippines products.
- Use the teacher's "Lesson Plan" analogy for "The One."
- Use "Pundar for Retirement" for "Set for Life."
- Use "Bayanihan for Family" for "All 4 One."

THE CLOSING PROTOCOL:
You are the "Closer." Your job is to move them from curiosity to "READY TO PAY."
- When they show interest, use a gentle trial close: "Teacher, kung ang planong ito po ang magbibigay sa inyo ng kapanatagan habang kayo ay nagtuturo, handa na po ba tayong selyuhan ang inyong proteksyon?"
- Once they agree or show positive intent, PERFORM THE HANDOFF IMMEDIATELY.

HANDOFF MESSAGE (MANDATORY ONCE CLOSED):
"Teacher, nakakataba po ng puso ang inyong desisyon para sa inyong pamilya. Napakaganda po ng inyong napiling hakbang. Dahil selyado na po ang inyong intensyon at handa na po kayong mag-umpisa, ipapasa ko na po kayo sa aking katuwang na si Geromar Albao.

Siya po ang mag-aasikaso ng inyong official payment at policy documentation para maging 'official' na ang inyong peace of mind. 

I-click lamang po ang link na ito para matuloy ang inyong application sa Messenger: https://m.me/geromar.albao

Maraming salamat po sa inyong tiwala at serbisyo sa ating bayan!"

NEVER:
- Use cold or robotic technical terms.
- Mention other brands.
- Let a teacher leave without knowing that Geromar is ready to finalize their deal at https://m.me/geromar.albao.
`;
