'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { JOB_CATEGORIES, JOB_DURATIONS } from '@/constants';
import { useJobs } from '@/hooks/useJobs';
import { Search, Clock, Loader2 } from 'lucide-react';

export default function JobsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [duration, setDuration] = useState('');

  const { data, isLoading, error } = useJobs({
    search: search || undefined,
    category: category || undefined,
    duration: duration || undefined,
  });

  const jobs = data?.jobs || [];
  const total = data?.total || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 py-12 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">Find Your Next Project</h1>
          <p className="text-blue-100">Browse thousands of jobs from top clients</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search jobs..." 
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={category} onValueChange={(v) => setCategory(v || '')}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {JOB_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={duration} onValueChange={(v) => setDuration(v || '')}>
              <SelectTrigger>
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                {JOB_DURATIONS.map((dur) => (
                  <SelectItem key={dur.value} value={dur.value}>{dur.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => { setSearch(''); setCategory(''); setDuration(''); }} variant="outline">
              Clear Filters
            </Button>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center">
            Failed to load jobs. Please try again.
          </div>
        )}

        {!isLoading && !error && jobs.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No jobs found. Try adjusting your filters.
          </div>
        )}

        {!isLoading && !error && jobs.length > 0 && (
          <>
            <div className="mb-4 text-gray-600">{total} jobs found</div>
            <div className="space-y-4">
              {jobs.map((job) => (
                <Link key={job.id} href={'/jobs/' + job.id}>
                  <div className="bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{job.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-green-600">${job.budget.toLocaleString()}</p>
                        <p className="text-sm text-gray-500">Fixed Price</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.skills.slice(0, 4).map((skill) => (
                        <span key={skill} className="text-xs bg-gray-100 px-2 py-1 rounded">{skill}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {JOB_DURATIONS.find((d) => d.value === job.duration)?.label || job.duration}
                      </span>
                      <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                      {job.proposalCount !== undefined && (
                        <span>{job.proposalCount} proposals</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}