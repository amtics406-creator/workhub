import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import toast from 'react-hot-toast';

export default function SearchJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');

  const fetchJobs = async (params = {}) => {
    setIsLoading(true);
    try {
      const { data } = await api.get('/jobs', { params });
      if (data.status === 'success') {
        setJobs(data.data.jobs);
      }
    } catch (error) {
      toast.error('Failed to load jobs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs({ search: searchQuery, category });
  };

  return (
    <div className="container mx-auto p-4 pt-24 min-h-screen">
      <div className="max-w-4xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Find Your Next Job</h1>
        <p className="text-muted-foreground">Search through thousands of available opportunities</p>
      </div>

      <div className="max-w-4xl mx-auto mb-10 bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input 
              className="pl-10" 
              placeholder="Job title, keywords, or company" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input 
              className="pl-10" 
              placeholder="Category (e.g. Plumber)" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" className="w-full md:w-auto">Search</Button>
        </form>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {isLoading ? (
          <div className="text-center py-12">Loading jobs...</div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">No jobs found matching your criteria.</div>
        ) : (
          jobs.map(job => (
            <Card key={job._id} className="hover:border-purple-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{job.employerId?.name || 'Company'} • {job.address}</p>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                      {job.category}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₹{job.budget.min} - ₹{job.budget.max}</p>
                    <p className="text-xs text-muted-foreground capitalize">{job.budget.type}</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-2 mb-4">
                  {job.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skillsRequired.map((skill: string, i: number) => (
                    <span key={i} className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <span className="text-xs text-muted-foreground">Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                  <Button asChild variant="default" size="sm">
                    <Link to={`/jobs/${job._id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
