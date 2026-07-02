import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import toast from 'react-hot-toast';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        if (data.status === 'success') {
          setJob(data.data.job);
        }
      } catch (error) {
        toast.error('Failed to load job details');
        navigate('/jobs');
      } finally {
        setIsLoading(false);
      }
    };
    fetchJob();
  }, [id, navigate]);

  const handleApply = async () => {
    if (!user) {
      toast.error('Please login to apply');
      navigate('/login');
      return;
    }
    
    setIsApplying(true);
    try {
      const { data } = await api.post(`/jobs/${id}/apply`);
      if (data.status === 'success') {
        toast.success('Successfully applied for the job!');
        // Refresh job to show applied status
        setJob(data.data.job);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to apply');
    } finally {
      setIsApplying(false);
    }
  };

  const handleAcceptApplicant = async (workerId: string) => {
    try {
      const { data } = await api.patch(`/jobs/${id}/status`, {
        status: 'in-progress',
        hiredWorkerId: workerId
      });
      if (data.status === 'success') {
        toast.success('Worker hired successfully!');
        setJob(data.data.job);
      }
    } catch (error: any) {
      toast.error('Failed to hire worker');
    }
  };

  if (isLoading) return <div className="text-center py-24">Loading...</div>;
  if (!job) return <div className="text-center py-24">Job not found</div>;

  const isEmployer = user?.id === job.employerId?._id;
  const hasApplied = job.applicants?.some((app: any) => app.workerId?._id === user?.id);

  return (
    <div className="container mx-auto p-4 pt-24 max-w-4xl min-h-screen">
      <Card className="mb-8">
        <CardHeader className="border-b pb-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-3xl mb-2">{job.title}</CardTitle>
              <p className="text-muted-foreground">{job.employerId?.name || 'Company'} • {job.address}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                ₹{job.budget.min} - ₹{job.budget.max}
              </p>
              <p className="text-sm text-muted-foreground capitalize">{job.budget.type}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Job Description</h3>
            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{job.description}</p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-3">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {job.skillsRequired.map((skill: string, i: number) => (
                <span key={i} className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {job.location?.coordinates && (
            <div>
              <h3 className="text-xl font-semibold mb-3">Location Map</h3>
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-64 mb-3 relative">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${job.location.coordinates[1]},${job.location.coordinates[0]}&z=15&output=embed`}
                />
              </div>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${job.location.coordinates[1]},${job.location.coordinates[0]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium inline-flex items-center"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          )}

          <div className="pt-6 border-t flex items-center justify-between">
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700">
              Status: {job.status.toUpperCase()}
            </span>
            
            {user?.role === 'worker' && job.status === 'open' && (
              <Button 
                size="lg" 
                onClick={handleApply} 
                disabled={isApplying || hasApplied}
                className="w-full md:w-auto"
              >
                {hasApplied ? 'Already Applied' : isApplying ? 'Applying...' : 'Apply Now'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Employer View: Applicants List */}
      {isEmployer && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Applicants ({job.applicants?.length || 0})</h2>
          {job.applicants?.length === 0 ? (
            <p className="text-muted-foreground">No applicants yet.</p>
          ) : (
            <div className="grid gap-4">
              {job.applicants?.map((app: any) => (
                <Card key={app._id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                        {app.workerId?.profileImage ? (
                          <img src={app.workerId.profileImage} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs">No Img</div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold">{app.workerId?.name}</h4>
                        <p className="text-sm text-muted-foreground">Status: <span className="capitalize">{app.status}</span></p>
                      </div>
                    </div>
                    {job.status === 'open' && app.status === 'pending' && (
                      <Button onClick={() => handleAcceptApplicant(app.workerId?._id)} variant="default">
                        Hire Worker
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
