import { createBrowserRouter, Navigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/Dashboard';
import Jobs from '../pages/Jobs';
import Candidates from '../pages/Candidates';
import Interviews from '../pages/Interviews';
import Settings from '../pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'jobs',
        element: <Jobs />,
      },
      {
        path: 'candidates',
        element: <Candidates />,
      },
      {
        path: 'interviews',
        element: <Interviews />,
      },
      {
        path: 'analytics',
        element: <div className="p-6">Analytics Page - Coming Soon</div>,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
    ],
  },
  {
    path: '*',
    element: (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 dark:text-gray-100">404</h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">Page not found</p>
          <a
            href="/dashboard"
            className="mt-6 inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    ),
  },
]);
