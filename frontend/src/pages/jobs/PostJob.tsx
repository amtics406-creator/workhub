import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function PostJob() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      const payload = {
        ...data,
        skillsRequired: data.skillsRequired.split(',').map((s: string) => s.trim()),
        budgetType: data.budgetType || 'fixed'
      };

      const response = await api.post('/jobs', payload);
      
      if (response.data.status === 'success') {
        toast.success('Job posted successfully!');
        navigate('/employer/dashboard');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to post job');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 pt-24 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Post a New Job</CardTitle>
          <CardDescription>Fill in the details to find the perfect talent for your project</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="space-y-2">
              <Label>Job Title</Label>
              <Input placeholder="e.g. Need an experienced Electrician" {...register('title', { required: true })} />
            </div>

            <div className="space-y-2">
              <Label>Job Description</Label>
              <textarea 
                className="w-full p-3 rounded-md border border-input bg-background text-sm"
                rows={5}
                placeholder="Describe the work required, timeline, and any specific expectations..."
                {...register('description', { required: true })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Input placeholder="e.g. Electrician, Construction" {...register('category', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label>Skills Required (Comma separated)</Label>
                <Input placeholder="e.g. Wiring, Installation" {...register('skillsRequired')} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Budget Min (₹)</Label>
                <Input type="number" placeholder="500" {...register('budgetMin', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label>Budget Max (₹)</Label>
                <Input type="number" placeholder="1000" {...register('budgetMax', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label>Budget Type</Label>
                <select 
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  {...register('budgetType')}
                >
                  <option value="fixed">Fixed Rate</option>
                  <option value="hourly">Hourly Rate</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Complete Address</Label>
              <Input placeholder="123 Main St, Mumbai" {...register('address', { required: true })} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Longitude</Label>
                <Input type="number" step="any" placeholder="72.8777" {...register('longitude', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label>Latitude</Label>
                <Input type="number" step="any" placeholder="19.0760" {...register('latitude', { required: true })} />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Posting Job...' : 'Post Job'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
