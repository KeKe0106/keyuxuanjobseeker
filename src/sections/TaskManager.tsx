import { useState } from 'react';
import {
  Plus,
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  MoreHorizontal,
  Trash2,
  Target,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { JobSearchGoal, Task, TaskCategory } from '@/types';

interface TaskManagerProps {
  goals: JobSearchGoal[];
  onAddGoal: (goal: JobSearchGoal) => void;
  onUpdateGoal: (goalId: string, updates: Partial<JobSearchGoal>) => void;
  onDeleteGoal: (goalId: string) => void;
  onUpdateTask: (goalId: string, taskId: string, updates: Partial<Task>) => void;
  calculateProgress: (goal: JobSearchGoal) => number;
}

const categoryColors: Record<TaskCategory, string> = {
  resume: 'bg-purple-100 text-purple-700',
  application: 'bg-blue-100 text-blue-700',
  interview: 'bg-green-100 text-green-700',
  networking: 'bg-orange-100 text-orange-700',
  'skill-building': 'bg-pink-100 text-pink-700',
  research: 'bg-gray-100 text-gray-700',
  'follow-up': 'bg-yellow-100 text-yellow-700',
};

const categoryLabels: Record<TaskCategory, string> = {
  resume: 'Resume',
  application: 'Application',
  interview: 'Interview',
  networking: 'Networking',
  'skill-building': 'Skill Building',
  research: 'Research',
  'follow-up': 'Follow-up',
};

const priorityColors = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

export function TaskManager({
  goals,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
  onUpdateTask,
  calculateProgress,
}: TaskManagerProps) {
  const [showNewGoalDialog, setShowNewGoalDialog] = useState(false);
  const [expandedGoals, setExpandedGoals] = useState<string[]>([]);
  const [newGoal, setNewGoal] = useState({
    title: '',
    deadline: '',
  });

  const toggleGoalExpansion = (goalId: string) => {
    setExpandedGoals(prev =>
      prev.includes(goalId) ? prev.filter(id => id !== goalId) : [...prev, goalId]
    );
  };

  const handleCreateGoal = () => {
    if (!newGoal.title || !newGoal.deadline) return;

    const goal: JobSearchGoal = {
      id: Date.now().toString(),
      title: newGoal.title,
      deadline: new Date(newGoal.deadline),
      status: 'active',
      progress: 0,
      tasks: generateDefaultTasks(newGoal.title),
      createdAt: new Date(),
    };

    onAddGoal(goal);
    setNewGoal({ title: '', deadline: '' });
    setShowNewGoalDialog(false);
  };

  const generateDefaultTasks = (_goalTitle: string): Task[] => {
    const tasks: Task[] = [
      {
        id: Date.now().toString() + '1',
        title: 'Update resume for target positions',
        description: 'Tailor your resume to highlight relevant skills and experiences',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        status: 'pending',
        priority: 'high',
        category: 'resume',
        subtasks: [
          { id: '1', title: 'Review job descriptions', completed: false },
          { id: '2', title: 'Update skills section', completed: false },
          { id: '3', title: 'Proofread and format', completed: false },
        ],
      },
      {
        id: Date.now().toString() + '2',
        title: 'Research target companies',
        description: 'Identify 10-15 companies that align with your career goals',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        status: 'pending',
        priority: 'medium',
        category: 'research',
        subtasks: [
          { id: '1', title: 'Create company list', completed: false },
          { id: '2', title: 'Research company culture', completed: false },
          { id: '3', title: 'Note key contacts', completed: false },
        ],
      },
      {
        id: Date.now().toString() + '3',
        title: 'Apply to 5 positions',
        description: 'Submit applications to selected job openings',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'pending',
        priority: 'high',
        category: 'application',
        subtasks: [
          { id: '1', title: 'Customize cover letters', completed: false },
          { id: '2', title: 'Submit applications', completed: false },
          { id: '3', title: 'Track application status', completed: false },
        ],
      },
    ];
    return tasks;
  };

  const activeGoals = goals.filter(g => g.status === 'active');
  const completedGoals = goals.filter(g => g.status === 'completed');

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-12">
      <div className="section-padding">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
              Job Search Goals
            </h1>
            <p className="text-gray-500">
              Track your progress and stay organized
            </p>
          </div>
          <Button onClick={() => setShowNewGoalDialog(true)} className="bg-[#007AFF] hover:bg-[#007AFF]/90">
            <Plus className="w-4 h-4 mr-2" />
            New Goal
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-semibold text-gray-900">{activeGoals.length}</p>
              <p className="text-sm text-gray-500">Active Goals</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-semibold text-gray-900">{completedGoals.length}</p>
              <p className="text-sm text-gray-500">Completed</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-semibold text-gray-900">
                {goals.reduce((acc, g) => acc + g.tasks.filter(t => t.status === 'completed').length, 0)}
              </p>
              <p className="text-sm text-gray-500">Tasks Done</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-semibold text-gray-900">
                {goals.reduce((acc, g) => acc + g.tasks.filter(t => t.status !== 'completed').length, 0)}
              </p>
              <p className="text-sm text-gray-500">Pending Tasks</p>
            </CardContent>
          </Card>
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          {goals.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-12 text-center">
                <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No goals yet</h3>
                <p className="text-gray-500 mb-4">Create your first job search goal to get started</p>
                <Button onClick={() => setShowNewGoalDialog(true)} className="bg-[#007AFF]">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Goal
                </Button>
              </CardContent>
            </Card>
          ) : (
            goals.map((goal) => {
              const progress = calculateProgress(goal);
              const isExpanded = expandedGoals.includes(goal.id);
              const completedTasks = goal.tasks.filter(t => t.status === 'completed').length;

              return (
                <Card key={goal.id} className="border-0 shadow-sm overflow-hidden">
                  <CardContent className="p-0">
                    {/* Goal Header */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg text-gray-900">{goal.title}</h3>
                            <Badge variant="secondary" className={goal.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                              {goal.status === 'active' ? 'Active' : 'Completed'}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              Due {new Date(goal.deadline).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              {completedTasks}/{goal.tasks.length} tasks
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <p className="text-2xl font-semibold text-gray-900">{progress}%</p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => onUpdateGoal(goal.id, { status: goal.status === 'active' ? 'completed' : 'active' })}>
                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                Mark as {goal.status === 'active' ? 'Completed' : 'Active'}
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => onDeleteGoal(goal.id)} className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <Button variant="ghost" size="icon" onClick={() => toggleGoalExpansion(goal.id)}>
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>
                      <Progress value={progress} className="mt-4 h-2" />
                    </div>

                    {/* Tasks */}
                    {isExpanded && (
                      <div className="border-t border-gray-100">
                        <div className="p-5 space-y-3">
                          {goal.tasks.map((task) => (
                            <div
                              key={task.id}
                              className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                            >
                              <button
                                onClick={() => onUpdateTask(goal.id, task.id, { status: task.status === 'completed' ? 'pending' : 'completed' })}
                                className="mt-0.5"
                              >
                                {task.status === 'completed' ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                                ) : (
                                  <Circle className="w-5 h-5 text-gray-400" />
                                )}
                              </button>
                              <div className="flex-1">
                                <p className={`font-medium ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                  {task.title}
                                </p>
                                <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="secondary" className={categoryColors[task.category]}>
                                    {categoryLabels[task.category]}
                                  </Badge>
                                  <Badge variant="secondary" className={priorityColors[task.priority]}>
                                    {task.priority}
                                  </Badge>
                                  <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {new Date(task.dueDate).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* New Goal Dialog */}
        <Dialog open={showNewGoalDialog} onOpenChange={setShowNewGoalDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Goal Title</label>
                <Input
                  placeholder="e.g., Land a Software Engineer position"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Target Date</label>
                <Input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                />
              </div>
              <div className="pt-4">
                <Button onClick={handleCreateGoal} className="w-full bg-[#007AFF]">
                  Create Goal
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
