
import { Article, Hospital } from './types';

export const COLORS = {
  NAVY_BLUE: '#004a99',
  CLEAN_WHITE: '#ffffff',
  LIGHT_GRAY: '#f3f4f6'
};

export const CHENNAI_CANCER_GUIDE: Article = {
  id: 'chennai-cancer-free',
  title: 'Comprehensive Guide to Free Cancer Treatment in Chennai: Hospitals, Schemes, and Support',
  excerpt: 'A complete authority guide on accessing zero-cost oncological care in Chennai through government schemes and charitable institutions.',
  category: 'Patient Guide',
  date: 'May 20, 2024',
  image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200',
  content: 'Facing a cancer diagnosis is one of life’s most challenging moments, made even more stressful by the high cost of treatment. However, Chennai—widely regarded as the medical capital of India—offers several avenues for free or highly subsidized cancer care for those in financial need. This guide explores how you can navigate the system to receive world-class treatment without the burden of debt.',
  sections: [
    {
      level: 'h2',
      title: 'Tamil Nadu Chief Minister’s Comprehensive Health Insurance Scheme (CMCHIS)',
      content: 'The CMCHIS is a life-saving initiative by the Tamil Nadu government, providing a robust safety net for low-income families. It covers a vast range of cancer treatments, including chemotherapy, radiation, and complex surgeries.'
    },
    {
      level: 'h3',
      title: 'How to Check Eligibility and Enroll in CMCHIS',
      content: [
        '1. Income Requirement: The annual family income must be less than ₹1.2 Lakh (verify latest limits at the collectorate).',
        '2. Documentation: Ensure you have your original Ration Card (Smart Card) and an Aadhaar card for all family members.',
        '3. Income Certificate: Visit your local Village Administrative Officer (VAO) to obtain a valid income certificate.',
        '4. Enrollment Center: Visit the dedicated CMCHIS kiosk at your District Collectorate or government hospital to take your biometric photo and receive your health card.',
        '5. Hospitalization: Present the card at the "Mayyam" desk of any empanelled hospital for cashless treatment.'
      ]
    },
    {
      level: 'h2',
      title: 'Top 5 Charitable Hospitals for Free Cancer Treatment in Chennai',
      content: 'Beyond government schemes, several private and semi-private institutions in Chennai operate on a philanthropic basis, offering free beds and subsidized treatment for the underprivileged.'
    },
    {
      level: 'h3',
      title: '1. Cancer Institute (WIA), Adyar',
      content: 'Address: Sardar Patel Rd, Adyar, Chennai - 600020. \nSpecialties: Pioneering research, comprehensive radiotherapy, and pediatric oncology. Over 60% of patients receive free or highly subsidized care here.'
    },
    {
      level: 'h3',
      title: '2. Government Royapettah Hospital',
      content: 'Address: 1, Westcott Rd, Royapettah, Chennai - 600014. \nSpecialties: Surgical Oncology and Palliative Care. As a government-run institution, treatment is completely free for those with a valid ration card.'
    },
    {
      level: 'h3',
      title: '3. Arignar Anna Memorial Cancer Hospital',
      content: 'Address: Karapakkam, Kanchipuram District (Near Chennai). \nSpecialties: Dedicated cancer center under the State Government providing advanced chemotherapy and diagnostic imaging at zero cost.'
    },
    {
      level: 'h3',
      title: '4. Voluntary Health Services (VHS), Taramani',
      content: 'Address: TTTI Post, Rajiv Gandhi Salai, Taramani, Chennai - 600113. \nSpecialties: Multi-specialty care with a strong focus on community health. Their sliding-scale payment system ensures the poorest pay nothing.'
    },
    {
      level: 'h3',
      title: '5. Sri Ramachandra Medical Centre (Charity Wing)',
      content: 'Address: No.1 Ramachandra Nagar, Porur, Chennai - 600116. \nSpecialties: Modern technology combined with dedicated charity beds for terminal and curative cancer treatments.'
    }
  ],
  faqs: [
    {
      question: 'Is the treatment truly free under CMCHIS?',
      answer: 'Yes, for empanelled procedures, the scheme provides cashless treatment. The hospital cannot charge you for medications or diagnostics included in the package.'
    },
    {
      question: 'Can patients from outside Tamil Nadu get free treatment in Chennai?',
      answer: 'While CMCHIS is for TN residents, charitable hospitals like the Adyar Cancer Institute (WIA) often help patients from other states based on their financial status and medical records.'
    },
    {
      question: 'What documents are mandatory for charitable treatment?',
      answer: 'Generally, an Income Certificate, Ration Card, Aadhaar Card, and all previous medical records/biopsy reports are essential.'
    }
  ]
};

export const MOCK_ARTICLES: Article[] = [
  CHENNAI_CANCER_GUIDE,
  {
    id: '1',
    title: 'Understanding Ayushman Bharat PM-JAY Scheme',
    excerpt: 'A comprehensive guide to the world\'s largest government-funded healthcare program.',
    content: 'The Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) is a flagship scheme of the Government of India...',
    category: 'Schemes',
    date: 'Oct 15, 2023',
    image: 'https://picsum.photos/seed/health1/800/400'
  }
];

export const MOCK_HOSPITALS: Hospital[] = [
  { id: 'h1', name: 'Cancer Institute (WIA)', location: 'Adyar, Chennai', contact: '044-22350131', specialty: 'Oncology' },
  { id: 'h2', name: 'Govt Royapettah Hospital', location: 'Royapettah, Chennai', contact: '044-28483051', specialty: 'Surgical Oncology' },
  { id: 'h3', name: 'VHS Hospital', location: 'Taramani, Chennai', contact: '044-22541972', specialty: 'General & Oncology' },
  { id: 'h4', name: 'AIIMS New Delhi', location: 'Ansari Nagar, Delhi', contact: '011-26588500', specialty: 'Multi-Specialty' },
  { id: 'h5', name: 'Tata Memorial', location: 'Parel, Mumbai', contact: '022-24177000', specialty: 'Oncology' }
];
