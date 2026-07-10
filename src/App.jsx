import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import Login from './pages/admin/Login';
import Register from './pages/admin/Register';
import Dashboard from './pages/admin/Dashboard';
import TopicsList from './pages/admin/TopicsList';
import TopicForm from './pages/admin/TopicForm';
import InsightsList from './pages/admin/InsightsList';
import InsightForm from './pages/admin/InsightForm';
import HabitsList from './pages/admin/HabitsList';
import HabitForm from './pages/admin/HabitForm';
import MythsList from './pages/admin/MythsList';
import MythForm from './pages/admin/MythForm';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';
import { AuthProvider } from './contexts/AuthContext';

const PublicLayout = () => (
  <div className="relative w-full min-h-screen bg-wellness-navy overflow-hidden flex flex-col">
    {/* Background ambient effects */}
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-wellness-green/20 blur-[120px] rounded-full mix-blend-screen opacity-50 animate-pulse"></div>
      <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] bg-wellness-cyan/20 blur-[100px] rounded-full mix-blend-screen opacity-50"></div>
    </div>

    <Navbar />
    
    <div className="flex-grow z-10">
      <Outlet />
    </div>

    <div className="z-10">
      <Footer />
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/topic/:slug" element={<TopicPage />} />
          </Route>

          {/* Auth Route */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/register" element={<Register />} />

          {/* Admin Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/topics" element={<TopicsList />} />
              <Route path="/admin/topics/new" element={<TopicForm />} />
              <Route path="/admin/topics/:id/edit" element={<TopicForm />} />
              <Route path="/admin/insights" element={<InsightsList />} />
              <Route path="/admin/insights/new" element={<InsightForm />} />
              <Route path="/admin/insights/:id/edit" element={<InsightForm />} />
              <Route path="/admin/habits" element={<HabitsList />} />
              <Route path="/admin/habits/new" element={<HabitForm />} />
              <Route path="/admin/habits/:id/edit" element={<HabitForm />} />
              <Route path="/admin/myths" element={<MythsList />} />
              <Route path="/admin/myths/new" element={<MythForm />} />
              <Route path="/admin/myths/:id/edit" element={<MythForm />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
