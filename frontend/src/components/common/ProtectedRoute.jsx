import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Loader2 } from 'lucide-react';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, token } = useAuthStore();
  const location = useLocation();

  // Full-page branded loader during initial token validation
  if (isLoading && token) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white font-bold text-2xl shadow-lg mb-4 animate-pulse">
          ⚡
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-text-secondary">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>Verifying authentication session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
