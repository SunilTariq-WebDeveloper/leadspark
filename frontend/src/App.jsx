// import React, { useEffect } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { useAuthStore } from './store/authStore';
// import { ProtectedRoute } from './components/common/ProtectedRoute';
// import { DashboardLayout } from './components/layout/DashboardLayout';
// import { ToastContainer } from './components/common/ToastContainer';
// import { PublicLayout } from "./components/layout/PublicLayout";

// // Public Landing Page
// import { LandingPage } from './pages/landing/LandingPage';

// // Auth Pages
// import { Login } from './pages/auth/Login';
// import { Register } from './pages/auth/Register';
// import { VerifyOtp } from './pages/auth/VerifyOtp';
// import { ForgotPassword } from './pages/auth/ForgotPassword';
// import { ResetPassword } from './pages/auth/ResetPassword';

// // Dashboard Pages
// import { DashboardOverview } from './pages/dashboard/DashboardOverview';
// import { FindLeads } from './pages/leads/FindLeads';
// import { MyLeads } from './pages/leads/MyLeads';
// import { SearchHistoryPage } from './pages/leads/SearchHistoryPage';
// import { AIAssistantPage } from './pages/ai/AIAssistantPage';
// import { AccountSettings } from './pages/settings/AccountSettings';
// import { HelpSupport } from './pages/support/HelpSupport';
// import { AdminDashboard } from './pages/admin/AdminDashboard';

// export const App = () => {
//   const { user, fetchCurrentUser } = useAuthStore();

//   useEffect(() => {
//     fetchCurrentUser();
//   }, []);

//   return (
//     <>
//      <Routes element={<PublicLayout />}>
//   <Route path="/" element={<LandingPage />} />
//   <Route path="/home" element={<LandingPage />} />
//   <Route path="/login" element={<Login />} />
//   <Route path="/register" element={<Register />} />
//   <Route path="/verify-otp" element={<VerifyOtp />} />
//   <Route path="/forgot-password" element={<ForgotPassword />} />

//         {/* Protected SaaS Dashboard Routes */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardLayout />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<DashboardOverview />} />
//           <Route path="find-leads" element={<FindLeads />} />
//           <Route path="my-leads" element={<MyLeads />} />
//           <Route path="history" element={<SearchHistoryPage />} />
//           <Route path="ai-assistant" element={<AIAssistantPage />} />
//           <Route path="analytics" element={<DashboardOverview />} />
//           <Route path="settings" element={<AccountSettings />} />
//           <Route path="support" element={<HelpSupport />} />
//           <Route path="admin" element={<AdminDashboard />} />
//         </Route>

//         {/* Fallback Redirection */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       {/* Global Toast Alerts */}
//       <ToastContainer />
//     </>
//   );
// };

// export default App;

import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { ToastContainer } from "./components/common/ToastContainer";
import { PublicLayout } from "./components/layout/PublicLayout";

// Public Landing Page
import { LandingPage } from "./pages/landing/LandingPage";

// Auth Pages
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { VerifyOtp } from "./pages/auth/VerifyOtp";
import { ForgotPassword } from "./pages/auth/ForgotPassword";
import { ResetPassword } from "./pages/auth/ResetPassword";

// Dashboard Pages
import { DashboardOverview } from "./pages/dashboard/DashboardOverview";
import { FindLeads } from "./pages/leads/FindLeads";
import { MyLeads } from "./pages/leads/MyLeads";
import { SearchHistoryPage } from "./pages/leads/SearchHistoryPage";
import { AIAssistantPage } from "./pages/ai/AIAssistantPage";
import { AccountSettings } from "./pages/settings/AccountSettings";
import { HelpSupport } from "./pages/support/HelpSupport";
import { AdminDashboard } from "./pages/admin/AdminDashboard";

export const App = () => {
  const { fetchCurrentUser } = useAuthStore();

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  return (
    <>
      <Routes>
        {/* Public & Auth Routes with Persistent Top Navbar */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* Protected SaaS Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardOverview />} />
          <Route path="find-leads" element={<FindLeads />} />
          <Route path="my-leads" element={<MyLeads />} />
          <Route path="history" element={<SearchHistoryPage />} />
          <Route path="ai-assistant" element={<AIAssistantPage />} />
          <Route path="analytics" element={<DashboardOverview />} />
          <Route path="settings" element={<AccountSettings />} />
          <Route path="support" element={<HelpSupport />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>

        {/* Fallback Redirection */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Toast Alerts */}
      <ToastContainer />
    </>
  );
};

export default App;