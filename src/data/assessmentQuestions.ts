import type { AssessmentQuestion } from '@/types';

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 'q1',
    question: 'When working on a project, what energizes you the most?',
    options: [
      { text: 'Analyzing data and finding patterns', traits: ['analytical', 'data-driven'] },
      { text: 'Collaborating with others and brainstorming', traits: ['collaborative', 'social'] },
      { text: 'Creating something new and innovative', traits: ['creative', 'innovative'] },
      { text: 'Organizing and optimizing processes', traits: ['organized', 'efficient'] },
    ],
  },
  {
    id: 'q2',
    question: 'In a team setting, which role do you naturally gravitate toward?',
    options: [
      { text: 'The strategist who plans and directs', traits: ['leadership', 'strategic'] },
      { text: 'The executor who gets things done', traits: ['action-oriented', 'practical'] },
      { text: 'The mediator who ensures harmony', traits: ['diplomatic', 'supportive'] },
      { text: 'The innovator who brings new ideas', traits: ['creative', 'visionary'] },
    ],
  },
  {
    id: 'q3',
    question: 'What type of work environment do you thrive in?',
    options: [
      { text: 'Fast-paced and dynamic', traits: ['adaptable', 'energetic'] },
      { text: 'Structured and predictable', traits: ['organized', 'reliable'] },
      { text: 'Autonomous and independent', traits: ['self-motivated', 'independent'] },
      { text: 'Collaborative and social', traits: ['team-player', 'communicative'] },
    ],
  },
  {
    id: 'q4',
    question: 'When faced with a complex problem, how do you approach it?',
    options: [
      { text: 'Break it down into smaller, manageable parts', traits: ['analytical', 'methodical'] },
      { text: 'Research and gather information first', traits: ['thorough', 'detail-oriented'] },
      { text: 'Trust my intuition and experience', traits: ['intuitive', 'experienced'] },
      { text: 'Consult with others for different perspectives', traits: ['collaborative', 'open-minded'] },
    ],
  },
  {
    id: 'q5',
    question: 'What motivates you most in your career?',
    options: [
      { text: 'Making a positive impact on society', traits: ['altruistic', 'purpose-driven'] },
      { text: 'Achieving financial security and success', traits: ['ambitious', 'practical'] },
      { text: 'Continuous learning and personal growth', traits: ['growth-minded', 'curious'] },
      { text: 'Recognition and advancement opportunities', traits: ['driven', 'career-focused'] },
    ],
  },
  {
    id: 'q6',
    question: 'How do you prefer to communicate?',
    options: [
      { text: 'Through written reports and documentation', traits: ['written-communication', 'detailed'] },
      { text: 'In face-to-face meetings and presentations', traits: ['verbal-communication', 'confident'] },
      { text: 'Via digital tools and messaging', traits: ['tech-savvy', 'efficient'] },
      { text: 'Through visual aids and demonstrations', traits: ['visual', 'creative'] },
    ],
  },
  {
    id: 'q7',
    question: 'What kind of tasks do you find most fulfilling?',
    options: [
      { text: 'Solving technical or logical challenges', traits: ['technical', 'problem-solver'] },
      { text: 'Helping and supporting others', traits: ['supportive', 'empathetic'] },
      { text: 'Building relationships and networking', traits: ['social', 'relationship-builder'] },
      { text: 'Creating content or products', traits: ['creative', 'productive'] },
    ],
  },
  {
    id: 'q8',
    question: 'How do you handle stress and tight deadlines?',
    options: [
      { text: 'Create a detailed plan and prioritize tasks', traits: ['organized', 'planner'] },
      { text: 'Focus on one task at a time until completion', traits: ['focused', 'determined'] },
      { text: 'Seek support from colleagues or mentors', traits: ['collaborative', 'resourceful'] },
      { text: 'Use stress as motivation to work harder', traits: ['resilient', 'driven'] },
    ],
  },
  {
    id: 'q9',
    question: 'Which of these activities sounds most appealing to you?',
    options: [
      { text: 'Analyzing market trends and financial data', traits: ['analytical', 'business-minded'] },
      { text: 'Designing user experiences or interfaces', traits: ['creative', 'user-focused'] },
      { text: 'Teaching or mentoring others', traits: ['educational', 'patient'] },
      { text: 'Building and fixing technical systems', traits: ['technical', 'hands-on'] },
    ],
  },
  {
    id: 'q10',
    question: 'What is your ideal work-life balance?',
    options: [
      { text: 'Career-focused with occasional long hours', traits: ['ambitious', 'dedicated'] },
      { text: 'Flexible schedule that allows for personal time', traits: ['balanced', 'flexible'] },
      { text: 'Remote work with location independence', traits: ['independent', 'adaptable'] },
      { text: 'Structured 9-5 with clear boundaries', traits: ['organized', 'disciplined'] },
    ],
  },
];

// Personality type mapping based on trait combinations
export const personalityTypes: Record<string, { name: string; description: string; roles: string[]; industries: string[] }> = {
  'analytical-data-driven': {
    name: 'The Analyst',
    description: 'You excel at processing information, identifying patterns, and making data-driven decisions. Your logical approach and attention to detail make you valuable in roles requiring critical thinking.',
    roles: ['Data Analyst', 'Business Analyst', 'Financial Analyst', 'Research Scientist', 'Market Researcher'],
    industries: ['Technology', 'Finance', 'Consulting', 'Healthcare', 'Research'],
  },
  'creative-innovative': {
    name: 'The Creator',
    description: 'You bring fresh perspectives and innovative solutions to challenges. Your imagination and artistic sensibility help you excel in roles that require originality and vision.',
    roles: ['Product Designer', 'UX/UI Designer', 'Content Creator', 'Marketing Specialist', 'Brand Manager'],
    industries: ['Technology', 'Media', 'Advertising', 'Entertainment', 'Design'],
  },
  'collaborative-social': {
    name: 'The Connector',
    description: 'You thrive in social environments and excel at building relationships. Your communication skills and empathy make you effective in roles that require interpersonal interaction.',
    roles: ['Human Resources', 'Sales Representative', 'Customer Success Manager', 'Community Manager', 'Recruiter'],
    industries: ['Technology', 'Retail', 'Hospitality', 'Healthcare', 'Education'],
  },
  'organized-efficient': {
    name: 'The Organizer',
    description: 'You excel at creating structure and optimizing processes. Your methodical approach and reliability make you essential in roles requiring coordination and planning.',
    roles: ['Project Manager', 'Operations Manager', 'Executive Assistant', 'Event Planner', 'Supply Chain Analyst'],
    industries: ['Technology', 'Logistics', 'Hospitality', 'Construction', 'Manufacturing'],
  },
  'leadership-strategic': {
    name: 'The Leader',
    description: 'You naturally take charge and inspire others toward common goals. Your strategic thinking and decisiveness make you effective in roles requiring direction and vision.',
    roles: ['Team Lead', 'Product Manager', 'Entrepreneur', 'Management Consultant', 'Department Director'],
    industries: ['Technology', 'Consulting', 'Finance', 'Healthcare', 'Education'],
  },
  'technical-problem-solver': {
    name: 'The Engineer',
    description: 'You enjoy tackling complex technical challenges and building solutions. Your logical mindset and persistence make you valuable in roles requiring technical expertise.',
    roles: ['Software Engineer', 'Systems Architect', 'DevOps Engineer', 'Data Engineer', 'Security Analyst'],
    industries: ['Technology', 'Finance', 'Healthcare', 'Government', 'Telecommunications'],
  },
  'supportive-empathetic': {
    name: 'The Helper',
    description: 'You find fulfillment in supporting and empowering others. Your compassion and patience make you effective in roles focused on care and service.',
    roles: ['Social Worker', 'Counselor', 'Teacher', 'Nurse', 'Customer Support Specialist'],
    industries: ['Healthcare', 'Education', 'Non-profit', 'Government', 'Social Services'],
  },
  'ambitious-driven': {
    name: 'The Achiever',
    description: 'You are goal-oriented and motivated by success. Your determination and competitive spirit drive you to excel in high-performance environments.',
    roles: ['Investment Banker', 'Management Consultant', 'Sales Director', 'Business Development', 'Startup Founder'],
    industries: ['Finance', 'Consulting', 'Technology', 'Real Estate', 'Venture Capital'],
  },
};

export function analyzeResults(answers: { questionId: string; selectedOption: number }[]) {
  const traitCounts: Record<string, number> = {};

  answers.forEach(answer => {
    const question = assessmentQuestions.find(q => q.id === answer.questionId);
    if (question) {
      const selectedTraits = question.options[answer.selectedOption].traits;
      selectedTraits.forEach(trait => {
        traitCounts[trait] = (traitCounts[trait] || 0) + 1;
      });
    }
  });

  // Sort traits by frequency
  const sortedTraits = Object.entries(traitCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([trait]) => trait);

  // Determine personality type based on top traits
  let personalityType = personalityTypes['analytical-data-driven']; // default
  
  for (const [key, type] of Object.entries(personalityTypes)) {
    const keyTraits = key.split('-');
    const matchCount = keyTraits.filter(trait => sortedTraits.slice(0, 4).includes(trait)).length;
    if (matchCount >= 2) {
      personalityType = type;
      break;
    }
  }

  return {
    personalityType: personalityType.name,
    description: personalityType.description,
    strengths: sortedTraits.slice(0, 5),
    recommendedRoles: personalityType.roles,
    industries: personalityType.industries,
  };
}