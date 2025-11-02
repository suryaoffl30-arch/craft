export type Company = {
  rank: number;
  name: string;
  logo: string;
  marketCap: string;
  price: string;
  workforce: string;
  country: string;
  category: 'Technology' | 'Finance' | 'Healthcare';
  description: string;
  topRoles: string[];
  requiredSkills: string[];
};

export const companies: Company[] = [
  {
    rank: 1,
    name: 'Innovatech',
    logo: 'company-logo-1',
    marketCap: '$2.5T',
    price: '$150.00',
    workforce: '150,000',
    country: 'USA',
    category: 'Technology',
    description: 'A leading technology giant specializing in software and hardware.',
    topRoles: ['Software Engineer', 'Product Manager', 'Data Scientist'],
    requiredSkills: ['React', 'Node.js', 'Python', 'AWS', 'Machine Learning'],
  },
  {
    rank: 2,
    name: 'FinSecure',
    logo: 'company-logo-2',
    marketCap: '$1.2T',
    price: '$300.50',
    workforce: '80,000',
    country: 'UK',
    category: 'Finance',
    description: 'A global financial services firm providing investment banking and asset management.',
    topRoles: ['Financial Analyst', 'Investment Banker', 'Risk Manager'],
    requiredSkills: ['Excel', 'SQL', 'Financial Modeling', 'Tableau', 'R'],
  },
  {
    rank: 3,
    name: 'HealthWell',
    logo: 'company-logo-3',
    marketCap: '$800B',
    price: '$80.25',
    workforce: '250,000',
    country: 'Canada',
    category: 'Healthcare',
    description: 'A multinational healthcare company focused on pharmaceuticals and medical devices.',
    topRoles: ['Research Scientist', 'Medical Sales Rep', 'Clinical Trial Manager'],
    requiredSkills: ['Biotechnology', 'Pharmacology', 'Sales', 'Project Management', 'Data Analysis'],
  },
  {
    rank: 4,
    name: 'QuantumLeap',
    logo: 'company-logo-1',
    marketCap: '$1.8T',
    price: '$220.75',
    workforce: '95,000',
    country: 'USA',
    category: 'Technology',
    description: 'Pioneers in quantum computing and artificial intelligence solutions.',
    topRoles: ['Quantum Researcher', 'AI/ML Engineer', 'Cloud Architect'],
    requiredSkills: ['Qiskit', 'TensorFlow', 'PyTorch', 'Kubernetes', 'Go'],
  },
    {
    rank: 5,
    name: 'Nexus Bank',
    logo: 'company-logo-2',
    marketCap: '$950B',
    price: '$120.00',
    workforce: '120,000',
    country: 'Germany',
    category: 'Finance',
    description: 'A leading digital bank transforming personal and business finance.',
    topRoles: ['Data Engineer', 'Cybersecurity Analyst', 'UX/UI Designer'],
    requiredSkills: ['Python', 'Spark', 'Network Security', 'Figma', 'JavaScript'],
  },
  {
    rank: 6,
    name: 'BioGenex',
    logo: 'company-logo-3',
    marketCap: '$600B',
    price: '$150.45',
    workforce: '60,000',
    country: 'USA',
    category: 'Healthcare',
    description: 'A biotechnology company developing therapies for genetic diseases.',
    topRoles: ['Geneticist', 'Bioinformatics Scientist', 'Regulatory Affairs Manager'],
    requiredSkills: ['CRISPR', 'Next-Gen Sequencing', 'R', 'Python', 'FDA Regulations'],
  }
];

export const careerGuides = [
    {
        title: 'How to Prepare for a Job Interview',
        intro: 'Master the art of interviewing with our comprehensive guide.',
        thumbnail: 'career-guide-1',
    },
    {
        title: 'Mock Interview Guide',
        intro: 'Practice makes perfect. Use our guide to ace your mock interviews.',
        thumbnail: 'career-guide-2',
    },
    {
        title: 'Resume and Cover Letter Templates',
        intro: 'Craft the perfect application with our professional templates.',
        thumbnail: 'career-guide-3',
    }
];

export const careerRoles = [
  {
    title: 'Software Developer',
    salaryRange: '$80k - $150k',
    topSkills: ['React', 'Node.js', 'Python', 'AWS', 'Docker'],
    trendingCompanies: ['Innovatech', 'QuantumLeap', 'Google'],
    difficulty: 'Medium',
  },
  {
    title: 'Data Analyst',
    salaryRange: '$70k - $120k',
    topSkills: ['SQL', 'Python', 'Tableau', 'Excel', 'R'],
    trendingCompanies: ['FinSecure', 'Nexus Bank', 'Amazon'],
    difficulty: 'Medium',
  },
  {
    title: 'Marketing Manager',
    salaryRange: '$90k - $160k',
    topSkills: ['SEO', 'SEM', 'Content Marketing', 'Google Analytics', 'Social Media'],
    trendingCompanies: ['Facebook', 'HubSpot', 'Shopify'],
    difficulty: 'Hard',
  },
];
