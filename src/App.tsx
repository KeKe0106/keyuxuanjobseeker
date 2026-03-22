import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Dashboard } from '@/sections/Dashboard';
import { CareerAssessment } from '@/sections/CareerAssessment';
import { JobSearch } from '@/sections/JobSearch';
import { TaskManager } from '@/sections/TaskManager';
import { AIAssistant } from '@/sections/AIAssistant';
import { Profile } from '@/sections/Profile';
import { 
  useUserStore, 
  useAssessmentStore, 
  useJobsStore, 
  useGoalsStore, 
  useChatStore 
} from '@/hooks/useStore';
import type { AppSection, CareerAssessment as CareerAssessmentType } from '@/types';

function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  
  const { user, updateUser } = useUserStore();
  const { assessment, saveAssessment } = useAssessmentStore();
  const { savedJobs, saveJob, unsaveJob } = useJobsStore();
  const { goals, addGoal, updateGoal, deleteGoal, updateTask, calculateProgress } = useGoalsStore();
  const { messages, addMessage, clearHistory } = useChatStore();

  const handleAssessmentComplete = (newAssessment: CareerAssessmentType) => {
    saveAssessment(newAssessment);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <Dashboard 
            assessment={assessment} 
            goals={goals}
            onNavigate={setActiveSection}
          />
        );
      
      case 'assessment':
        return (
          <CareerAssessment
            existingAssessment={assessment}
            onComplete={handleAssessmentComplete}
            onNavigate={setActiveSection}
          />
        );
      
      case 'jobs':
        return (
          <JobSearch
            assessment={assessment}
            savedJobs={savedJobs}
            onSaveJob={saveJob}
            onUnsaveJob={unsaveJob}
          />
        );
      
      case 'tasks':
        return (
          <TaskManager
            goals={goals}
            onAddGoal={addGoal}
            onUpdateGoal={updateGoal}
            onDeleteGoal={deleteGoal}
            onUpdateTask={updateTask}
            calculateProgress={calculateProgress}
          />
        );
      
      case 'assistant':
        return (
          <AIAssistant
            messages={messages}
            onAddMessage={addMessage}
            onClearHistory={clearHistory}
            assessment={assessment}
            goals={goals}
          />
        );
      
      case 'profile':
        return (
          <Profile
            user={user}
            assessment={assessment}
            goals={goals}
            onUpdateUser={updateUser}
            onNavigate={setActiveSection}
          />
        );
      
      default:
        return (
          <Dashboard 
            assessment={assessment} 
            goals={goals}
            onNavigate={setActiveSection}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      <main className="animate-fade-in">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;
