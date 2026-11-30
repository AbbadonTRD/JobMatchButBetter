export interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  logo: string;
  color: 'purple' | 'blue' | 'green' | 'orange';
}

export const jobData: Job[] = [
  {
    id: '1',
    company: 'TechFlow Solutions',
    role: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    salary: '$120,000 - $150,000',
    description: 'Join our innovative team building next-generation web applications with React, TypeScript, and modern tools.',
    requirements: ['5+ years React experience', 'TypeScript proficiency', 'Modern CSS/Tailwind', 'Git workflows'],
    benefits: ['Remote work', 'Health insurance', '401k matching', 'Learning budget'],
    logo: 'TF',
    color: 'purple'
  },
  {
    id: '2',
    company: 'DataDriven Corp',
    role: 'Full Stack Engineer',
    location: 'Austin, TX',
    salary: '$100,000 - $130,000',
    description: 'Build scalable data platforms and user-facing applications in a fast-paced startup environment.',
    requirements: ['Node.js & React', 'Database design', 'API development', 'Cloud platforms'],
    benefits: ['Equity package', 'Flexible hours', 'Premium healthcare', 'Team retreats'],
    logo: 'DD',
    color: 'blue'
  },
  {
    id: '3',
    company: 'GreenTech Innovations',
    role: 'DevOps Engineer',
    location: 'Seattle, WA',
    salary: '$110,000 - $140,000',
    description: 'Lead infrastructure automation and deployment pipelines for sustainable technology solutions.',
    requirements: ['AWS/Azure experience', 'Kubernetes', 'CI/CD pipelines', 'Infrastructure as Code'],
    benefits: ['Environmental mission', 'Stock options', 'Unlimited PTO', 'Green commute bonus'],
    logo: 'GT',
    color: 'green'
  },
  {
    id: '4',
    company: 'Creative Studios Inc',
    role: 'UI/UX Designer',
    location: 'New York, NY',
    salary: '$85,000 - $110,000',
    description: 'Design beautiful, intuitive user experiences for web and mobile applications.',
    requirements: ['Figma expertise', 'Design systems', 'User research', 'Prototyping'],
    benefits: ['Creative freedom', 'Design conferences', 'Top-tier equipment', 'Wellness programs'],
    logo: 'CS',
    color: 'orange'
  },
  {
    id: '5',
    company: 'FinanceForward',
    role: 'Backend Developer',
    location: 'Chicago, IL',
    salary: '$95,000 - $125,000',
    description: 'Build robust financial systems and APIs that handle millions of transactions securely.',
    requirements: ['Python/Java', 'Database optimization', 'Security practices', 'Microservices'],
    benefits: ['Financial bonuses', 'Learning stipend', 'Health & dental', 'Hybrid work'],
    logo: 'FF',
    color: 'purple'
  },
  {
    id: '6',
    company: 'GameForge Studios',
    role: 'Game Developer',
    location: 'Los Angeles, CA',
    salary: '$90,000 - $120,000',
    description: 'Create immersive gaming experiences using Unity and cutting-edge technologies.',
    requirements: ['Unity/Unreal Engine', 'C# programming', 'Game design', '3D graphics'],
    benefits: ['Game library access', 'Creative projects', 'Team gaming sessions', 'Flexible schedule'],
    logo: 'GF',
    color: 'blue'
  },
  {
    id: '7',
    company: 'HealthTech Solutions',
    role: 'Mobile Developer',
    location: 'Boston, MA',
    salary: '$105,000 - $135,000',
    description: 'Develop mobile health applications that improve patient outcomes and healthcare delivery.',
    requirements: ['React Native/Flutter', 'Healthcare compliance', 'API integration', 'App store deployment'],
    benefits: ['Healthcare mission', 'Professional development', 'Comprehensive benefits', 'Work-life balance'],
    logo: 'HT',
    color: 'green'
  }
];