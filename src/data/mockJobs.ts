import type { Job } from '@/types';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Junior Software Engineer',
    company: {
      name: 'TechCorp',
      industry: 'Technology',
      size: '500-1000 employees',
      description: 'Leading technology company focused on cloud solutions',
    },
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: '$80,000 - $110,000',
    description: 'We are looking for a passionate Junior Software Engineer to join our growing team. You will work on cutting-edge projects and collaborate with experienced developers.',
    requirements: [
      'Bachelor\'s degree in Computer Science or related field',
      'Proficiency in JavaScript, Python, or Java',
      'Understanding of web development fundamentals',
      'Strong problem-solving skills',
      'Good communication and teamwork abilities',
    ],
    postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '2',
    title: 'Marketing Associate',
    company: {
      name: 'GrowthLabs',
      industry: 'Marketing',
      size: '100-500 employees',
      description: 'Digital marketing agency specializing in growth strategies',
    },
    location: 'New York, NY',
    type: 'full-time',
    salary: '$55,000 - $75,000',
    description: 'Join our dynamic marketing team to help clients grow their brands. You will assist in campaign management, content creation, and performance analysis.',
    requirements: [
      'Bachelor\'s degree in Marketing, Communications, or related field',
      'Experience with social media platforms',
      'Basic knowledge of SEO and content marketing',
      'Strong writing and editing skills',
      'Creative mindset and attention to detail',
    ],
    postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '3',
    title: 'Data Analyst Intern',
    company: {
      name: 'DataDriven Inc.',
      industry: 'Data Analytics',
      size: '200-500 employees',
      description: 'Analytics company helping businesses make data-driven decisions',
    },
    location: 'Remote',
    type: 'internship',
    salary: '$25/hour',
    description: 'Learn from experienced data analysts while working on real projects. You will assist in data collection, cleaning, analysis, and visualization.',
    requirements: [
      'Currently pursuing a degree in Statistics, Mathematics, or related field',
      'Familiarity with SQL and Python or R',
      'Basic understanding of data visualization tools',
      'Strong analytical and critical thinking skills',
      'Ability to work independently and remotely',
    ],
    postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '4',
    title: 'UX Designer',
    company: {
      name: 'DesignStudio',
      industry: 'Design',
      size: '50-100 employees',
      description: 'Award-winning design agency creating exceptional user experiences',
    },
    location: 'Austin, TX',
    type: 'full-time',
    salary: '$70,000 - $95,000',
    description: 'Create intuitive and beautiful user experiences for our diverse client base. You will conduct user research, create wireframes, and collaborate with developers.',
    requirements: [
      'Bachelor\'s degree in Design, HCI, or related field',
      'Portfolio demonstrating UX/UI design skills',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Understanding of user-centered design principles',
      'Experience with prototyping and user testing',
    ],
    postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '5',
    title: 'Product Manager',
    company: {
      name: 'InnovateTech',
      industry: 'Technology',
      size: '1000+ employees',
      description: 'Global technology company building next-generation products',
    },
    location: 'Seattle, WA',
    type: 'full-time',
    salary: '$95,000 - $130,000',
    description: 'Lead product development from conception to launch. You will work closely with engineering, design, and business teams to deliver exceptional products.',
    requirements: [
      'Bachelor\'s degree in Business, Engineering, or related field',
      'Strong analytical and problem-solving abilities',
      'Excellent communication and leadership skills',
      'Understanding of agile development methodologies',
      'Passion for technology and user experience',
    ],
    postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '6',
    title: 'Human Resources Coordinator',
    company: {
      name: 'PeopleFirst',
      industry: 'Human Resources',
      size: '100-500 employees',
      description: 'HR solutions provider focused on employee experience',
    },
    location: 'Chicago, IL',
    type: 'full-time',
    salary: '$50,000 - $65,000',
    description: 'Support our HR team in recruitment, onboarding, and employee engagement initiatives. You will be the first point of contact for employee inquiries.',
    requirements: [
      'Bachelor\'s degree in Human Resources, Business, or related field',
      'Strong interpersonal and communication skills',
      'Organized and detail-oriented',
      'Experience with HRIS systems preferred',
      'Passion for helping others succeed',
    ],
    postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '7',
    title: 'Financial Analyst',
    company: {
      name: 'FinanceHub',
      industry: 'Finance',
      size: '500-1000 employees',
      description: 'Investment firm providing financial advisory services',
    },
    location: 'Boston, MA',
    type: 'full-time',
    salary: '$65,000 - $85,000',
    description: 'Analyze financial data and prepare reports to support investment decisions. You will work with senior analysts and learn from industry experts.',
    requirements: [
      'Bachelor\'s degree in Finance, Accounting, or Economics',
      'Strong Excel and financial modeling skills',
      'Attention to detail and accuracy',
      'Understanding of financial statements',
      'CFA or CPA pursuit preferred',
    ],
    postedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '8',
    title: 'Content Writer',
    company: {
      name: 'ContentKing',
      industry: 'Media',
      size: '50-100 employees',
      description: 'Content marketing agency creating compelling brand stories',
    },
    location: 'Remote',
    type: 'part-time',
    salary: '$30/hour',
    description: 'Create engaging content for blogs, social media, and marketing materials. You will research topics, write articles, and optimize content for SEO.',
    requirements: [
      'Bachelor\'s degree in English, Journalism, or related field',
      'Excellent writing and editing skills',
      'Understanding of SEO best practices',
      'Ability to meet deadlines consistently',
      'Portfolio of writing samples',
    ],
    postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '9',
    title: 'Sales Development Representative',
    company: {
      name: 'SalesForce Pro',
      industry: 'Sales',
      size: '200-500 employees',
      description: 'B2B sales solutions provider helping companies grow revenue',
    },
    location: 'Denver, CO',
    type: 'full-time',
    salary: '$45,000 - $65,000 + Commission',
    description: 'Start your sales career by generating leads and qualifying prospects. You will learn sales fundamentals and have opportunities for rapid advancement.',
    requirements: [
      'Bachelor\'s degree in Business or related field',
      'Strong communication and persuasion skills',
      'Resilient and goal-oriented mindset',
      'Willingness to learn and adapt',
      'Previous sales experience is a plus',
    ],
    postedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
  {
    id: '10',
    title: 'Research Assistant',
    company: {
      name: 'BioMed Research',
      industry: 'Healthcare',
      size: '1000+ employees',
      description: 'Leading biomedical research institution advancing healthcare',
    },
    location: 'San Diego, CA',
    type: 'full-time',
    salary: '$45,000 - $60,000',
    description: 'Support cutting-edge research projects in our state-of-the-art facilities. You will assist in experiments, data collection, and literature reviews.',
    requirements: [
      'Bachelor\'s degree in Biology, Chemistry, or related science',
      'Laboratory experience preferred',
      'Strong attention to detail',
      'Ability to follow protocols precisely',
      'Passion for scientific discovery',
    ],
    postedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    url: '#',
    isSaved: false,
  },
];

export function searchJobs(query: string, filters?: { type?: string; location?: string; industry?: string }) {
  return mockJobs.filter(job => {
    const matchesQuery = 
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.name.toLowerCase().includes(query.toLowerCase()) ||
      job.description.toLowerCase().includes(query.toLowerCase());
    
    const matchesType = !filters?.type || job.type === filters.type;
    const matchesLocation = !filters?.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesIndustry = !filters?.industry || job.company.industry === filters.industry;
    
    return matchesQuery && matchesType && matchesLocation && matchesIndustry;
  });
}

export function getJobById(id: string) {
  return mockJobs.find(job => job.id === id);
}

export function getRecommendedJobs(traits: string[]) {
  // Simple recommendation logic based on traits
  const traitKeywords: Record<string, string[]> = {
    'analytical': ['Data', 'Analyst', 'Research'],
    'creative': ['Design', 'Content', 'Marketing'],
    'technical': ['Engineer', 'Developer', 'Software'],
    'social': ['Sales', 'HR', 'Coordinator'],
    'organized': ['Manager', 'Operations', 'Project'],
  };

  const keywords = traits.flatMap(trait => traitKeywords[trait] || []);
  
  return mockJobs.filter(job => 
    keywords.some(keyword => 
      job.title.includes(keyword) || 
      job.description.includes(keyword)
    )
  ).slice(0, 5);
}