// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  profile?: UserProfile;
  careerAssessment?: CareerAssessment;
}

export interface UserProfile {
  major: string;
  graduationYear: string;
  university: string;
  skills: string[];
  preferences: JobPreferences;
}

export interface JobPreferences {
  industries: string[];
  locations: string[];
  jobTypes: ('full-time' | 'part-time' | 'internship' | 'remote')[];
  salaryRange?: {
    min: number;
    max: number;
  };
}

// Career Assessment Types
export interface CareerAssessment {
  completedAt: Date;
  personalityType: string;
  strengths: string[];
  recommendedRoles: string[];
  industries: string[];
  answers: AssessmentAnswer[];
}

export interface AssessmentAnswer {
  questionId: string;
  selectedOption: number;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    traits: string[];
  }[];
}

// Job Types
export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'remote';
  salary?: string;
  description: string;
  requirements: string[];
  postedAt: Date;
  url: string;
  isSaved: boolean;
}

export interface Company {
  name: string;
  logo?: string;
  industry: string;
  size: string;
  description?: string;
}

// Task Management Types
export interface JobSearchGoal {
  id: string;
  title: string;
  deadline: Date;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  tasks: Task[];
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  category: TaskCategory;
  subtasks: Subtask[];
  completedAt?: Date;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export type TaskCategory = 
  | 'resume'
  | 'application'
  | 'interview'
  | 'networking'
  | 'skill-building'
  | 'research'
  | 'follow-up';

// AI Assistant Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export interface AIInsight {
  type: 'tip' | 'warning' | 'success' | 'info';
  title: string;
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Navigation Types
export type AppSection = 
  | 'dashboard'
  | 'assessment'
  | 'jobs'
  | 'tasks'
  | 'assistant'
  | 'profile';