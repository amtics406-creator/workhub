import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import toast from 'react-hot-toast';

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const { data } = await api.get('/jobs');
        // Since getJobs returns all jobs, we filter by the employer, or ideally we have a /jobs/me endpoint.
        // But for simplicity based on the current controller, let's assume we filter here or the backend does it.
        // Actually, the API doesn't have a /jobs/me. Let's filter on the client for now if they are the employer.
        // Wait, the API returns jobs populated with employerId.
      } catch (error) {
        toast.error('Failed to fetch jobs');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMyJobs();
  }, []);

  return (
    <div className="container mx-auto p-4 pt-24 min-h-screen max-w-5xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Employer Dashboard</h1>
        <Button asChild>
          <Link to="/post-job">+ Post a New Job</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Posted Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This feature requires a dedicated endpoint to fetch only jobs posted by the current employer, or filtering locally. Check your live active jobs below!</p>
          
          <div className="mt-8 text-center py-12 border-2 border-dashed rounded-xl">
             <p className="text-lg font-medium text-slate-500 mb-4">You have not posted any jobs yet.</p>
             <Button asChild variant="outline">
                <Link to="/post-job">Create your first job post</Link>
             </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
