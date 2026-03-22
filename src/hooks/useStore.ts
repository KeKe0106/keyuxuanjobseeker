import { useState, useEffect, useCallback } from 'react';
import type { 
  User, 
  CareerAssessment, 
  Job, 
  JobSearchGoal, 
  ChatMessage,
  Task 
} from '@/types';

// Storage keys
const STORAGE_KEYS = {
  USER: 'careerpath_user',
  ASSESSMENT: 'careerpath_assessment',
  SAVED_JOBS: 'careerpath_saved_jobs',
  GOALS: 'careerpath_goals',
  CHAT_HISTORY: 'careerpath_chat_history',
  ONBOARDING_COMPLETE: 'careerpath_onboarding_complete',
};

// User Store
export function useUserStore() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.USER);
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoaded(true);
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => {
      const updated = prev ? { ...prev, ...updates } : updates as User;
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearUser = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  }, []);

  return { user, updateUser, clearUser, isLoaded };
}

// Assessment Store
export function useAssessmentStore() {
  const [assessment, setAssessment] = useState<CareerAssessment | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.ASSESSMENT);
    if (stored) {
      const parsed = JSON.parse(stored);
      setAssessment({
        ...parsed,
        completedAt: new Date(parsed.completedAt),
      });
    }
  }, []);

  const saveAssessment = useCallback((data: CareerAssessment) => {
    setAssessment(data);
    localStorage.setItem(STORAGE_KEYS.ASSESSMENT, JSON.stringify(data));
  }, []);

  const clearAssessment = useCallback(() => {
    setAssessment(null);
    localStorage.removeItem(STORAGE_KEYS.ASSESSMENT);
  }, []);

  return { assessment, saveAssessment, clearAssessment };
}

// Jobs Store
export function useJobsStore() {
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.SAVED_JOBS);
    if (stored) {
      const parsed = JSON.parse(stored);
      setSavedJobs(parsed.map((job: Job) => ({
        ...job,
        postedAt: new Date(job.postedAt),
      })));
    }
  }, []);

  const saveJob = useCallback((job: Job) => {
    setSavedJobs(prev => {
      const updated = [...prev, { ...job, isSaved: true }];
      localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const unsaveJob = useCallback((jobId: string) => {
    setSavedJobs(prev => {
      const updated = prev.filter(j => j.id !== jobId);
      localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isJobSaved = useCallback((jobId: string) => {
    return savedJobs.some(j => j.id === jobId);
  }, [savedJobs]);

  return { savedJobs, saveJob, unsaveJob, isJobSaved };
}

// Goals Store
export function useGoalsStore() {
  const [goals, setGoals] = useState<JobSearchGoal[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.GOALS);
    if (stored) {
      const parsed = JSON.parse(stored);
      setGoals(parsed.map((goal: JobSearchGoal) => ({
        ...goal,
        deadline: new Date(goal.deadline),
        createdAt: new Date(goal.createdAt),
        tasks: goal.tasks.map((task: Task) => ({
          ...task,
          dueDate: new Date(task.dueDate),
          completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        })),
      })));
    }
  }, []);

  const addGoal = useCallback((goal: JobSearchGoal) => {
    setGoals(prev => {
      const updated = [...prev, goal];
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateGoal = useCallback((goalId: string, updates: Partial<JobSearchGoal>) => {
    setGoals(prev => {
      const updated = prev.map(g => g.id === goalId ? { ...g, ...updates } : g);
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteGoal = useCallback((goalId: string) => {
    setGoals(prev => {
      const updated = prev.filter(g => g.id !== goalId);
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addTaskToGoal = useCallback((goalId: string, task: Task) => {
    setGoals(prev => {
      const updated = prev.map(g => {
        if (g.id === goalId) {
          return { ...g, tasks: [...g.tasks, task] };
        }
        return g;
      });
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateTask = useCallback((goalId: string, taskId: string, updates: Partial<Task>) => {
    setGoals(prev => {
      const updated = prev.map(g => {
        if (g.id === goalId) {
          return {
            ...g,
            tasks: g.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t),
          };
        }
        return g;
      });
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const calculateProgress = useCallback((goal: JobSearchGoal) => {
    if (goal.tasks.length === 0) return 0;
    const completed = goal.tasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / goal.tasks.length) * 100);
  }, []);

  return {
    goals,
    addGoal,
    updateGoal,
    deleteGoal,
    addTaskToGoal,
    updateTask,
    calculateProgress,
  };
}

// Chat Store
export function useChatStore() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY);
    if (stored) {
      const parsed = JSON.parse(stored);
      setMessages(parsed.map((msg: ChatMessage) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      })));
    }
  }, []);

  const addMessage = useCallback((message: ChatMessage) => {
    setMessages(prev => {
      const updated = [...prev, message];
      // Keep only last 100 messages
      const trimmed = updated.slice(-100);
      localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(trimmed));
      return trimmed;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEYS.CHAT_HISTORY);
  }, []);

  return { messages, addMessage, clearHistory };
}

// Onboarding Store
export function useOnboardingStore() {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
    setIsComplete(stored === 'true');
  }, []);

  const completeOnboarding = useCallback(() => {
    setIsComplete(true);
    localStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
  }, []);

  const resetOnboarding = useCallback(() => {
    setIsComplete(false);
    localStorage.removeItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
  }, []);

  return { isComplete, completeOnboarding, resetOnboarding };
}