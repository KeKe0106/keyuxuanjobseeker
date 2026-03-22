import { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Heart,
  ExternalLink,
  Filter,
  Building2,
  Bookmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { mockJobs, getRecommendedJobs } from '@/data/mockJobs';
import type { Job, CareerAssessment } from '@/types';

interface JobSearchProps {
  assessment: CareerAssessment | null;
  savedJobs: Job[];
  onSaveJob: (job: Job) => void;
  onUnsaveJob: (jobId: string) => void;
}

export function JobSearch({ assessment, savedJobs, onSaveJob, onUnsaveJob }: JobSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: '',
    location: '',
  });
  const [activeTab, setActiveTab] = useState<'all' | 'recommended' | 'saved'>('all');

  const filteredJobs = useMemo(() => {
    let jobs = mockJobs;

    if (activeTab === 'recommended' && assessment) {
      jobs = getRecommendedJobs(assessment.strengths);
    } else if (activeTab === 'saved') {
      jobs = savedJobs;
    }

    if (searchQuery) {
      jobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.type) {
      jobs = jobs.filter(job => job.type === filters.type);
    }

    if (filters.location) {
      jobs = jobs.filter(job => 
        job.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    return jobs;
  }, [searchQuery, filters, activeTab, assessment, savedJobs]);

  const isJobSaved = (jobId: string) => savedJobs.some(j => j.id === jobId);

  const formatDate = (date: Date) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'bg-blue-100 text-blue-700';
      case 'part-time': return 'bg-purple-100 text-purple-700';
      case 'internship': return 'bg-green-100 text-green-700';
      case 'remote': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-12">
      <div className="section-padding">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
            Find Your Next Opportunity
          </h1>
          <p className="text-gray-500">
            Browse jobs tailored to your career profile
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search jobs, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-base border-gray-200"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className={`h-12 px-4 ${showFilters ? 'bg-gray-100' : ''}`}
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'all'
                  ? 'bg-[#007AFF] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Jobs
            </button>
            {assessment && (
              <button
                onClick={() => setActiveTab('recommended')}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'recommended'
                    ? 'bg-[#007AFF] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Recommended for You
              </button>
            )}
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'saved'
                  ? 'bg-[#007AFF] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Saved ({savedJobs.length})
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Job Type</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-gray-200 text-sm"
                    >
                      <option value="">All Types</option>
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="internship">Internship</option>
                      <option value="remote">Remote</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Location</label>
                    <Input
                      placeholder="City or state..."
                      value={filters.location}
                      onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-500">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
          </p>
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-12 text-center">
                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </CardContent>
            </Card>
          ) : (
            filteredJobs.map((job) => (
              <Card 
                key={job.id} 
                className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJob(job)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Company Logo Placeholder */}
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-gray-400" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">{job.title}</h3>
                          <p className="text-gray-600">{job.company.name}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isJobSaved(job.id)) {
                              onUnsaveJob(job.id);
                            } else {
                              onSaveJob(job);
                            }
                          }}
                          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <Heart 
                            className={`w-5 h-5 ${
                              isJobSaved(job.id) 
                                ? 'fill-red-500 text-red-500' 
                                : 'text-gray-400'
                            }`} 
                          />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <Badge variant="secondary" className={getJobTypeColor(job.type)}>
                          {job.type.replace('-', ' ')}
                        </Badge>
                        {job.salary && (
                          <span className="text-green-600 font-medium">{job.salary}</span>
                        )}
                      </div>

                      <p className="text-gray-600 mt-3 line-clamp-2">{job.description}</p>

                      <div className="flex items-center justify-between mt-4">
                        <span className="text-sm text-gray-400 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Posted {formatDate(job.postedAt)}
                        </span>
                        <Button size="sm" variant="outline">
                          View Details
                          <ExternalLink className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Job Detail Dialog */}
      <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-7 h-7 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <DialogTitle className="text-xl font-semibold text-gray-900">
                      {selectedJob.title}
                    </DialogTitle>
                    <p className="text-gray-600">{selectedJob.company.name}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <Badge variant="secondary" className={getJobTypeColor(selectedJob.type)}>
                        {selectedJob.type.replace('-', ' ')}
                      </Badge>
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {selectedJob.location}
                      </span>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {selectedJob.salary && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Salary</h4>
                    <p className="text-green-600 font-medium">{selectedJob.salary}</p>
                  </div>
                )}

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">About the Role</h4>
                  <p className="text-gray-600 leading-relaxed">{selectedJob.description}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Requirements</h4>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#007AFF] mt-2 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">About {selectedJob.company.name}</h4>
                  <p className="text-gray-600">{selectedJob.company.description}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Company size: {selectedJob.company.size} • {selectedJob.company.industry}
                  </p>
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <Button 
                    className="flex-1 bg-[#007AFF] hover:bg-[#007AFF]/90"
                    onClick={() => window.open(selectedJob.url, '_blank')}
                  >
                    Apply Now
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (isJobSaved(selectedJob.id)) {
                        onUnsaveJob(selectedJob.id);
                      } else {
                        onSaveJob(selectedJob);
                      }
                    }}
                  >
                    <Bookmark className={`w-4 h-4 mr-2 ${isJobSaved(selectedJob.id) ? 'fill-current' : ''}`} />
                    {isJobSaved(selectedJob.id) ? 'Saved' : 'Save'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
