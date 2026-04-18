import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useUiStore } from './store/useUiStore';

// Layouts
import MainLayout from './components/layout/MainLayout';
// import DashboardLayout from './components/layout/DashboardLayout';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const Assessment = lazy(() => import('./pages/Assessment'));
const Processing = lazy(() => import('./pages/Assessment/Processing'));
const Results = lazy(() => import('./pages/Results'));
const CareerDetail = lazy(() => import('./pages/CareerDetail'));
const Jobs = lazy(() => import('./pages/Jobs'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/Admin/index'));
const AdminUsers = lazy(() => import('./pages/Admin/Users'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading Fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
  </div>
);

function App() {
  const isDarkMode = useUiStore((state) => state.isDarkMode);

  // Sync dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes with MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/processing" element={<Processing />} />
          <Route path="/results" element={<Results />} />
          <Route path="/career/:slug" element={<CareerDetail />} />
          <Route path="/jobs" element={<Jobs />} />
        </Route>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="careers" element={<AdminDashboard />} /> {/* Mock reuse */}
          <Route path="jobs" element={<AdminDashboard />} /> {/* Mock reuse */}
        </Route>
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
