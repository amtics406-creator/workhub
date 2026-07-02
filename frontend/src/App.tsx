import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { Navbar } from './components/layout/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Profile from './pages/profile/Profile';
import PostJob from './pages/jobs/PostJob';
import SearchJobs from './pages/jobs/SearchJobs';
import JobDetails from './pages/jobs/JobDetails';
import Chat from './pages/chat/Chat';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployerDashboard from './pages/employer/EmployerDashboard';
import WorkerDashboard from './pages/worker/WorkerDashboard';
import { ThemeProvider } from './components/theme-provider';

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="workhub-theme">
      <AuthProvider>
        <Router>
          <Toaster position="top-right" />
          <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs" element={<SearchJobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          
          {/* Protected Routes - Shared */}
          <Route element={<ProtectedRoute allowedRoles={['employer', 'worker', 'admin']} />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/chat" element={<Chat />} />
          </Route>

          {/* Protected Routes - Employer */}
          <Route element={<ProtectedRoute allowedRoles={['employer']} />}>
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/post-job" element={<PostJob />} />
          </Route>

          {/* Protected Routes - Worker */}
          <Route element={<ProtectedRoute allowedRoles={['worker']} />}>
            <Route path="/worker/dashboard" element={<WorkerDashboard />} />
          </Route>

          {/* Protected Routes - Admin */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          {/* Fallback */}
          <Route path="/unauthorized" element={<div className="p-8 text-center text-red-500">Unauthorized Access</div>} />
          <Route path="*" element={<div className="p-8 text-center">404 - Page Not Found</div>} />
        </Routes>
      </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
