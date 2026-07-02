import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/profile/me');
        if (data.status === 'success') {
          setProfile(data.data.profile);
          setFormData(data.data.profile);
        }
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const formPayload = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== undefined) {
          formPayload.append(key, formData[key]);
        }
      });
      if (file) {
        formPayload.append('profileImage', file);
      }

      const { data } = await api.put('/profile/me', formPayload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (data.status === 'success') {
        toast.success('Profile updated successfully');
        setProfile(data.data.profile);
      }
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-12 text-center">Loading profile...</div>;

  return (
    <div className="container mx-auto p-4 pt-24 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Manage Profile</CardTitle>
          <CardDescription>Update your personal and professional details</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="flex items-center gap-6 mb-6">
              <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden border">
                {profile?.profileImage ? (
                  <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="profileImage">Profile Picture</Label>
                <Input id="profileImage" type="file" accept="image/*" onChange={handleFileChange} />
              </div>
            </div>

            {user?.role === 'worker' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input name="name" value={formData.name || ''} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Input name="category" value={formData.category || ''} onChange={handleChange} placeholder="e.g. Electrician, Carpenter" />
                  </div>
                  <div className="space-y-2">
                    <Label>Skills (Comma separated)</Label>
                    <Input name="skills" value={formData.skills || ''} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label>Hourly Rate (₹)</Label>
                    <Input name="hourlyRate" type="number" value={formData.hourlyRate || ''} onChange={handleChange} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Bio / Experience</Label>
                  <textarea 
                    name="bio" 
                    value={formData.bio || ''} 
                    onChange={handleChange} 
                    className="w-full p-3 rounded-md border border-input bg-background text-sm"
                    rows={4}
                  />
                </div>
              </>
            )}

            {user?.role === 'employer' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input name="companyName" value={formData.companyName || ''} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label>Owner Name</Label>
                    <Input name="ownerName" value={formData.ownerName || ''} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label>Business Category</Label>
                    <Input name="businessCategory" value={formData.businessCategory || ''} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label>Company Registration Number (Optional)</Label>
                    <Input name="companyRegistrationNumber" value={formData.companyRegistrationNumber || ''} onChange={handleChange} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Company Address</Label>
                  <textarea 
                    name="address" 
                    value={formData.address || ''} 
                    onChange={handleChange} 
                    className="w-full p-3 rounded-md border border-input bg-background text-sm"
                    rows={3}
                  />
                </div>
              </>
            )}

            <Button type="submit" disabled={isSaving} className="w-full md:w-auto">
              {isSaving ? 'Saving Changes...' : 'Save Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
