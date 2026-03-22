import { useState } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Sparkles,
  RefreshCw,
  Briefcase,
  Building2,
  Lightbulb
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { assessmentQuestions, analyzeResults } from '@/data/assessmentQuestions';
import type { CareerAssessment, AssessmentAnswer, AppSection } from '@/types';

interface CareerAssessmentProps {
  existingAssessment: CareerAssessment | null;
  onComplete: (assessment: CareerAssessment) => void;
  onNavigate: (section: AppSection) => void;
}

export function CareerAssessment({ existingAssessment, onComplete, onNavigate }: CareerAssessmentProps) {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof analyzeResults> | null>(null);

  const handleStart = () => {
    setIsStarted(true);
    setAnswers([]);
    setCurrentQuestion(0);
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    const existingIndex = newAnswers.findIndex(
      a => a.questionId === assessmentQuestions[currentQuestion].id
    );
    
    if (existingIndex >= 0) {
      newAnswers[existingIndex].selectedOption = optionIndex;
    } else {
      newAnswers.push({
        questionId: assessmentQuestions[currentQuestion].id,
        selectedOption: optionIndex,
      });
    }
    
    setAnswers(newAnswers);

    // Auto-advance after selection
    setTimeout(() => {
      if (currentQuestion < assessmentQuestions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        completeAssessment(newAnswers);
      }
    }, 300);
  };

  const completeAssessment = (finalAnswers: AssessmentAnswer[]) => {
    const analysis = analyzeResults(finalAnswers);
    setResult(analysis);
    setIsCompleted(true);
    
    const assessment: CareerAssessment = {
      completedAt: new Date(),
      personalityType: analysis.personalityType,
      strengths: analysis.strengths,
      recommendedRoles: analysis.recommendedRoles,
      industries: analysis.industries,
      answers: finalAnswers,
    };
    
    onComplete(assessment);
  };

  const handleRetake = () => {
    setIsStarted(false);
    setIsCompleted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  const progress = ((currentQuestion + 1) / assessmentQuestions.length) * 100;

  // Show results if assessment is completed
  if (isCompleted && result) {
    return (
      <div className="min-h-screen pt-20 lg:pt-24 pb-12">
        <div className="section-padding max-w-4xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
              Assessment Complete!
            </h1>
            <p className="text-gray-500">
              Here's what we discovered about your career profile
            </p>
          </div>

          <div className="space-y-6">
            {/* Personality Type */}
            <Card className="border-0 shadow-lg overflow-hidden animate-slide-up">
              <div className="p-6 lg:p-8 bg-gradient-to-br from-[#007AFF] to-[#5856D6]">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                  <span className="text-white/80 font-medium">Your Personality Type</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
                  {result.personalityType}
                </h2>
                <p className="text-white/90 text-lg leading-relaxed">
                  {result.description}
                </p>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card className="border-0 shadow-sm animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Your Strengths</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.strengths.map((strength, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Industries */}
              <Card className="border-0 shadow-sm animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Recommended Industries</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.industries.map((industry, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1.5 bg-purple-50 text-purple-700 text-sm font-medium rounded-lg"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recommended Roles */}
            <Card className="border-0 shadow-sm animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Recommended Roles</h3>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {result.recommendedRoles.map((role, i) => (
                    <div 
                      key={i}
                      className="p-4 bg-blue-50 rounded-xl border border-blue-100"
                    >
                      <p className="font-medium text-gray-900">{role}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Button 
                onClick={() => onNavigate('jobs')}
                className="flex-1 bg-[#007AFF] hover:bg-[#007AFF]/90"
              >
                <Briefcase className="w-4 h-4 mr-2" />
                Find Matching Jobs
              </Button>
              <Button 
                variant="outline"
                onClick={() => onNavigate('tasks')}
                className="flex-1"
              >
                Create Job Search Plan
              </Button>
              <Button 
                variant="ghost"
                onClick={handleRetake}
                className="sm:w-auto"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Retake
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show existing assessment
  if (existingAssessment && !isStarted) {
    return (
      <div className="min-h-screen pt-20 lg:pt-24 pb-12">
        <div className="section-padding max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
              Career Assessment
            </h1>
            <p className="text-gray-500">
              You've already completed your assessment
            </p>
          </div>

          <Card className="border-0 shadow-lg overflow-hidden">
            <div className="p-6 lg:p-8 bg-gradient-to-br from-[#007AFF] to-[#5856D6]">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-white" />
                <span className="text-white/80 font-medium">Your Personality Type</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {existingAssessment.personalityType}
              </h2>
              <p className="text-white/80">
                Completed on {new Date(existingAssessment.completedAt).toLocaleDateString()}
              </p>
            </div>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Your Strengths</h3>
                  <div className="flex flex-wrap gap-2">
                    {existingAssessment.strengths.slice(0, 5).map((strength, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-2">Recommended Roles</h3>
                  <div className="flex flex-wrap gap-2">
                    {existingAssessment.recommendedRoles.slice(0, 4).map((role, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-blue-50 text-[#007AFF] text-sm rounded-full"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button 
                  onClick={() => onNavigate('jobs')}
                  className="flex-1 bg-[#007AFF] hover:bg-[#007AFF]/90"
                >
                  Browse Jobs
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleStart}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Retake
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show start screen
  if (!isStarted) {
    return (
      <div className="min-h-screen pt-20 lg:pt-24 pb-12">
        <div className="section-padding max-w-2xl mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-3">
              Discover Your Career Path
            </h1>
            <p className="text-gray-500 text-lg">
              Answer 10 simple questions to understand your strengths, personality, 
              and find career paths that match your profile.
            </p>
          </div>

          <Card className="border-0 shadow-sm animate-slide-up">
            <CardContent className="p-6 lg:p-8">
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#007AFF] font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Answer Questions</h3>
                    <p className="text-sm text-gray-500">10 multiple-choice questions about your preferences</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#007AFF] font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Get Your Profile</h3>
                    <p className="text-sm text-gray-500">Discover your personality type and strengths</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#007AFF] font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Explore Careers</h3>
                    <p className="text-sm text-gray-500">Get personalized job recommendations</p>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleStart}
                className="w-full bg-[#007AFF] hover:bg-[#007AFF]/90 h-12 text-base"
              >
                Start Assessment
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <p className="text-center text-sm text-gray-400 mt-4">
                Takes about 3-5 minutes to complete
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show question
  const question = assessmentQuestions[currentQuestion];
  const currentAnswer = answers.find(a => a.questionId === question.id);

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-12">
      <div className="section-padding max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {assessmentQuestions.length}
            </span>
            <span className="text-sm font-medium text-[#007AFF]">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="border-0 shadow-lg animate-scale-in">
          <CardContent className="p-6 lg:p-8">
            <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-6">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    currentAnswer?.selectedOption === index
                      ? 'border-[#007AFF] bg-blue-50'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      currentAnswer?.selectedOption === index
                        ? 'border-[#007AFF]'
                        : 'border-gray-300'
                    }`}>
                      {currentAnswer?.selectedOption === index && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#007AFF]" />
                      )}
                    </div>
                    <span className={`font-medium ${
                      currentAnswer?.selectedOption === index
                        ? 'text-[#007AFF]'
                        : 'text-gray-700'
                    }`}>
                      {option.text}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <Button
                variant="ghost"
                onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              <span className="text-sm text-gray-400">
                {currentQuestion + 1} / {assessmentQuestions.length}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
