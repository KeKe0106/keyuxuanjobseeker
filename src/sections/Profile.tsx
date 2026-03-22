import { useState } from 'react';
import {
  User,
  GraduationCap,
  Building2,
  Briefcase,
  MapPin,
  Edit3,
  Save,
  X,
  Sparkles,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { User as UserType, CareerAssessment, JobSearchGoal, AppSection } from '@/types';

interface ProfileProps {
  user: UserType | null;
  assessment: CareerAssessment | null;
  goals: JobSearchGoal[];
  onUpdateUser: (updates: Partial<UserType>) => void;
  onNavigate: (section: AppSection) => void;
}

export function Profile({ user, assessment, goals, onUpdateUser, onNavigate }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    major: user?.profile?.major || '',
    university: user?.profile?.university || '',
    graduationYear: user?.profile?.graduationYear || '',
    skills: user?.profile?.skills?.join(', ') || '',
    preferredIndustries: user?.profile?.preferences?.industries?.join(', ') || '',
    preferredLocations: user?.profile?.preferences?.locations?.join(', ') || '',
  });

  const handleSave = () => {
    onUpdateUser({
      name: formData.name,
      email: formData.email,
      profile: {
        major: formData.major,
        university: formData.university,
        graduationYear: formData.graduationYear,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
        preferences: {
          industries: formData.preferredIndustries.split(',').map(s => s.trim()).filter(Boolean),
          locations: formData.preferredLocations.split(',').map(s => s.trim()).filter(Boolean),
          jobTypes: user?.profile?.preferences?.jobTypes || ['full-time'],
        },
      },
    });
    setIsEditing(false);
  };

  const completedTasks = goals.reduce((acc, goal) => 
    acc + goal.tasks.filter(t => t.status === 'completed').length, 0
  );
  const totalTasks = goals.reduce((acc, goal) => acc + goal.tasks.length, 0);

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-12">
      <div className="section-padding">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
              Your Profile
            </h1>
            <p className="text-gray-500">
              Manage your information and preferences
            </p>
          </div>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)} variant="outline">
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} className="bg-[#007AFF]">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <User className="w-5 h-5 text-[#007AFF]" />
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Full Name</label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Email</label>
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">University</label>
                        <Input
                          value={formData.university}
                          onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                          placeholder="Your university"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Major</label>
                        <Input
                          value={formData.major}
                          onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                          placeholder="Your major"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Expected Graduation Year</label>
                      <Input
                        value={formData.graduationYear}
                        onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                        placeholder="e.g., 2024"
                      />
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center">
                        <span className="text-2xl font-semibold text-white">
                          {user?.name?.charAt(0) || '?'}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{user?.name || 'Not set'}</h3>
                        <p className="text-gray-500">{user?.email || 'No email set'}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{user?.profile?.major || 'Major not set'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{user?.profile?.university || 'University not set'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">Class of {user?.profile?.graduationYear || 'Not set'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Skills & Preferences */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#007AFF]" />
                  Skills & Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Skills (comma-separated)</label>
                      <Input
                        value={formData.skills}
                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                        placeholder="e.g., JavaScript, Python, Project Management"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Preferred Industries (comma-separated)</label>
                      <Input
                        value={formData.preferredIndustries}
                        onChange={(e) => setFormData({ ...formData, preferredIndustries: e.target.value })}
                        placeholder="e.g., Technology, Finance, Healthcare"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Preferred Locations (comma-separated)</label>
                      <Input
                        value={formData.preferredLocations}
                        onChange={(e) => setFormData({ ...formData, preferredLocations: e.target.value })}
                        placeholder="e.g., San Francisco, New York, Remote"
                      />
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {user?.profile?.skills?.length ? (
                          user.profile.skills.map((skill, i) => (
                            <Badge key={i} variant="secondary" className="bg-blue-50 text-blue-700">
                              {skill}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-gray-400 text-sm">No skills added yet</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Preferred Industries</h4>
                      <div className="flex flex-wrap gap-2">
                        {user?.profile?.preferences?.industries?.length ? (
                          user.profile.preferences.industries.map((industry, i) => (
                            <Badge key={i} variant="secondary" className="bg-purple-50 text-purple-700">
                              {industry}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-gray-400 text-sm">No preferences set</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Preferred Locations</h4>
                      <div className="flex flex-wrap gap-2">
                        {user?.profile?.preferences?.locations?.length ? (
                          user.profile.preferences.locations.map((location, i) => (
                            <Badge key={i} variant="secondary" className="bg-green-50 text-green-700">
                              <MapPin className="w-3 h-3 mr-1" />
                              {location}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-gray-400 text-sm">No locations set</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Career Assessment */}
            {assessment && (
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#007AFF]" />
                    Career Assessment Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{assessment.personalityType}</h3>
                      <p className="text-sm text-gray-500 mb-3">
                        Completed on {new Date(assessment.completedAt).toLocaleDateString()}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {assessment.strengths.slice(0, 5).map((strength, i) => (
                          <Badge key={i} variant="secondary" className="bg-gray-100 text-gray-700">
                            {strength}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Your Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Active Goals</span>
                  <span className="text-2xl font-semibold text-gray-900">
                    {goals.filter(g => g.status === 'active').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Completed Goals</span>
                  <span className="text-2xl font-semibold text-gray-900">
                    {goals.filter(g => g.status === 'completed').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tasks Completed</span>
                  <span className="text-2xl font-semibold text-gray-900">
                    {completedTasks}/{totalTasks}
                  </span>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Overall Progress</span>
                    <span className="text-sm font-medium text-[#007AFF]">
                      {totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#007AFF] rounded-full transition-all duration-500"
                      style={{ width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {!assessment && (
              <Card className="border-0 shadow-sm bg-gradient-to-br from-[#007AFF] to-[#5856D6]">
                <CardContent className="p-6">
                  <Sparkles className="w-8 h-8 text-white mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Take the Career Assessment
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    Discover your personality type and get personalized job recommendations.
                  </p>
                  <Button 
                    variant="secondary" 
                    className="w-full"
                    onClick={() => onNavigate('assessment')}
                  >
                    Start Assessment
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
