import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  User,
  Bot,
  Lightbulb,
  Briefcase,
  FileText,
  MessageSquare,
  Trash2,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ChatMessage, CareerAssessment, JobSearchGoal } from '@/types';

interface AIAssistantProps {
  messages: ChatMessage[];
  onAddMessage: (message: ChatMessage) => void;
  onClearHistory: () => void;
  assessment: CareerAssessment | null;
  goals: JobSearchGoal[];
}

const quickPrompts = [
  {
    icon: Briefcase,
    title: 'Job Search Tips',
    prompt: 'What are the most effective strategies for finding entry-level jobs as a recent graduate?',
  },
  {
    icon: FileText,
    title: 'Resume Help',
    prompt: 'How can I improve my resume to stand out to employers?',
  },
  {
    icon: MessageSquare,
    title: 'Interview Prep',
    prompt: 'What are common interview questions for entry-level positions and how should I answer them?',
  },
  {
    icon: Lightbulb,
    title: 'Career Advice',
    prompt: 'What skills should I focus on developing to advance my career?',
  },
];

// Simple rule-based responses
const getAIResponse = (userMessage: string, assessment: CareerAssessment | null, goals: JobSearchGoal[]): string => {
  const lowerMsg = userMessage.toLowerCase();
  
  // Job search tips
  if (lowerMsg.includes('job search') || lowerMsg.includes('find job') || lowerMsg.includes('finding')) {
    return `Here are some effective job search strategies for recent graduates:

1. **Leverage Your Network** - Reach out to alumni, professors, and family connections. Many jobs are filled through referrals.

2. **Optimize Your LinkedIn** - Keep your profile updated, use a professional photo, and engage with industry content regularly.

3. **Apply Strategically** - Quality over quantity. Tailor each application to the specific role and company.

4. **Use Multiple Platforms** - Don't just rely on one job board. Check company websites, LinkedIn, Indeed, and industry-specific sites.

5. **Follow Up** - Send a brief, polite follow-up email 1-2 weeks after applying if you haven't heard back.

Would you like more specific advice on any of these strategies?`;
  }

  // Resume help
  if (lowerMsg.includes('resume') || lowerMsg.includes('cv')) {
    return `Here are key tips to make your resume stand out:

1. **Keep it to One Page** - As a recent graduate, aim for a concise, one-page resume.

2. **Quantify Achievements** - Use numbers when possible (e.g., "Increased social media engagement by 40%").

3. **Tailor for Each Role** - Customize your resume keywords to match the job description.

4. **Highlight Projects** - Include relevant coursework, internships, and personal projects.

5. **Use Action Verbs** - Start bullet points with strong verbs like "Developed," "Led," "Created."

6. **Proofread** - Even small typos can hurt your chances. Have someone else review it.

Would you like me to help you with a specific section of your resume?`;
  }

  // Interview prep
  if (lowerMsg.includes('interview') || lowerMsg.includes('prepare')) {
    return `Common entry-level interview questions and how to answer them:

**"Tell me about yourself"**
- Keep it professional and relevant
- Structure: Present → Past → Future
- Example: "I'm a recent Computer Science graduate with internship experience in web development. I'm passionate about creating user-friendly applications and excited to contribute to your team."

**"What are your strengths?"**
- Choose 2-3 relevant strengths
- Provide specific examples
- Match them to the job requirements

**"Why do you want to work here?"**
- Research the company beforehand
- Mention specific projects, values, or culture aspects
- Connect to your career goals

**"Where do you see yourself in 5 years?"**
- Show ambition but be realistic
- Focus on growth within the company
- Mention skills you want to develop

Would you like help preparing for a specific type of interview question?`;
  }

  // Career advice
  if (lowerMsg.includes('career') || lowerMsg.includes('skill') || lowerMsg.includes('advice')) {
    let response = `Here are valuable skills to develop for career advancement:

**Technical Skills:**
- Data analysis and visualization
- Basic programming or automation
- Digital marketing fundamentals
- Project management tools (Asana, Trello, etc.)

**Soft Skills:**
- Communication and presentation
- Problem-solving and critical thinking
- Adaptability and continuous learning
- Emotional intelligence and teamwork

**Professional Skills:**
- Networking and relationship building
- Time management and prioritization
- Financial literacy
- Personal branding

`;
    
    if (assessment) {
      response += `Based on your assessment as "${assessment.personalityType}", I'd particularly recommend focusing on skills that align with your ${assessment.strengths.slice(0, 2).join(' and ')} strengths.`;
    }
    
    return response;
  }

  // Progress check
  if (lowerMsg.includes('progress') || lowerMsg.includes('how am i doing')) {
    const activeGoals = goals.filter(g => g.status === 'active');
    const completedTasks = goals.reduce((acc, g) => acc + g.tasks.filter(t => t.status === 'completed').length, 0);
    const totalTasks = goals.reduce((acc, g) => acc + g.tasks.length, 0);
    
    if (goals.length === 0) {
      return `You haven't set any goals yet! Creating structured goals is a great way to organize your job search. Would you like me to help you create your first goal?`;
    }
    
    return `Here's your current progress:

📊 **Goals:** ${activeGoals.length} active, ${goals.length - activeGoals.length} completed
✅ **Tasks:** ${completedTasks} completed out of ${totalTasks} total
📈 **Completion Rate:** ${totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%

${completedTasks < totalTasks / 2 ? "You're making good progress! Keep focusing on completing your daily tasks." : "Great job! You're more than halfway through your tasks."}

Is there a specific area where you'd like to accelerate your progress?`;
  }

  // Default response
  return `That's a great question! As your career assistant, I'm here to help with:

• Job search strategies and techniques
• Resume and cover letter advice
• Interview preparation tips
• Career planning and skill development
• Task and goal management

Could you provide a bit more context about what you're looking for? For example, are you asking about:
- A specific industry or role?
- A particular stage of the job search process?
- Advice on a specific skill or challenge?

I'm here to help you succeed in your job search journey!`;
};

export function AIAssistant({ messages, onAddMessage, onClearHistory, assessment, goals }: AIAssistantProps) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (messageText: string = input) => {
    if (!messageText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    onAddMessage(userMessage);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = getAIResponse(messageText, assessment, goals);
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      onAddMessage(aiMessage);
      setIsTyping(false);
    }, 1000);
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-12">
      <div className="section-padding h-[calc(100vh-6rem)]">
        <div className="grid lg:grid-cols-4 gap-6 h-full">
          {/* Sidebar */}
          <div className="hidden lg:block space-y-4">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                    <p className="text-xs text-gray-500">Career guidance & support</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  I'm here to help you with your job search journey. Ask me anything about careers, resumes, interviews, or job search strategies!
                </p>
                {messages.length > 0 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={onClearHistory}
                    className="w-full"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear History
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <h4 className="font-medium text-gray-900 mb-3">Quick Prompts</h4>
                <div className="space-y-2">
                  {quickPrompts.map((prompt, i) => {
                    const Icon = prompt.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => handleSend(prompt.prompt)}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-[#007AFF]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-gray-900">{prompt.title}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3 flex flex-col h-full">
            <Card className="border-0 shadow-sm flex-1 flex flex-col overflow-hidden">
              {/* Messages */}
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center mb-4">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      How can I help you today?
                    </h3>
                    <p className="text-gray-500 max-w-md">
                      Ask me about job search strategies, resume tips, interview preparation, or career advice. I'm here to support your job search journey!
                    </p>
                    
                    {/* Mobile Quick Prompts */}
                    <div className="grid grid-cols-2 gap-2 mt-6 w-full max-w-md lg:hidden">
                      {quickPrompts.map((prompt, i) => {
                        const Icon = prompt.icon;
                        return (
                          <button
                            key={i}
                            onClick={() => handleSend(prompt.prompt)}
                            className="flex items-center gap-2 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                          >
                            <Icon className="w-4 h-4 text-[#007AFF]" />
                            <span className="text-sm font-medium text-gray-700">{prompt.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.role === 'user' 
                            ? 'bg-gray-200' 
                            : 'bg-gradient-to-br from-[#007AFF] to-[#5856D6]'
                        }`}>
                          {message.role === 'user' ? (
                            <User className="w-4 h-4 text-gray-600" />
                          ) : (
                            <Bot className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <div className={`max-w-[80%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                          <div className={`rounded-2xl px-4 py-3 ${
                            message.role === 'user'
                              ? 'bg-[#007AFF] text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="whitespace-pre-line">{message.content}</p>
                          </div>
                          <span className="text-xs text-gray-400 mt-1 block">
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-gray-100 rounded-2xl px-4 py-3">
                          <div className="flex gap-1">
                            <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </ScrollArea>

              {/* Input Area */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    className="flex-1"
                  />
                  <Button 
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isTyping}
                    className="bg-[#007AFF] hover:bg-[#007AFF]/90"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
