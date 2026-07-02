import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WorkerDashboard() {

  return (
    <div className="container mx-auto p-4 pt-24 min-h-screen max-w-5xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Worker Dashboard</h1>
        <Button asChild>
          <Link to="/jobs">Find Work</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground font-medium">Jobs Applied</p>
            <h3 className="text-2xl font-bold">0</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground font-medium">Active Contracts</p>
            <h3 className="text-2xl font-bold">0</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground font-medium">Earnings</p>
            <h3 className="text-2xl font-bold">₹0</h3>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mt-4 text-center py-12 border-2 border-dashed rounded-xl">
             <p className="text-lg font-medium text-slate-500 mb-4">You have not applied to any jobs yet.</p>
             <Button asChild variant="outline">
                <Link to="/jobs">Browse available jobs</Link>
             </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
