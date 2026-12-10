import React, { useState, useRef, useEffect } from 'react';
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { Link } from "react-router-dom";
import { 
  Menu, 
  Search, 
  Bell, 
  Settings, 
  HelpCircle, 
  LogOut, 
  ChevronDown,
  ShieldCheck,
  CheckCircle,
  Building2
} from 'lucide-react';

export const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { toggleSidebar, addToast } = useUIStore();
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/dashboard/find-leads?keyword=${encodeURIComponent(navSearch.trim())}`);
      setNavSearch('');
    }
  };

  const handleLogout = async () => {
    await logout();
    addToast('You have been logged out safely.', 'info');
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-white px-4 md:px-6 shadow-sm">
      {/* Left section: Sidebar toggle & Global quick search */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          className="rounded-lg p-2 text-text-secondary hover:bg-primary-pale hover:text-primary transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          to="/home"
          className="flex items-center gap-1 text-sm font-medium text-text-secondary hover:text-primary whitespace-nowrap transition-colors"
        >
          <IoIosArrowBack className="h-4 w-4" />
          <span>Back to home</span>
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="relative w-full max-w-md hidden sm:block"
        >
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Quick search leads (e.g. Restaurants, Dental, Gyms)..."
            className="w-full rounded-lg border border-border bg-[#F8FAFC] py-2 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-all"
          />
        </form>
      </div>

      {/* Right section: System notifications & User profile */}
      <div className="flex items-center gap-3">
        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative rounded-lg p-2 text-text-secondary hover:bg-primary-pale hover:text-primary transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-border bg-white p-4 shadow-modal z-50">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-sm font-semibold text-text-primary">
                  System Notifications
                </span>
                <span className="text-xs bg-primary-pale text-primary font-medium px-2 py-0.5 rounded-full">
                  Active
                </span>
              </div>
              <div className="py-3 space-y-3">
                <div className="flex items-start gap-3 text-xs">
                  <div className="p-1.5 bg-blue-50 text-primary rounded-lg mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">
                      Google Places Platform
                    </p>
                    <p className="text-text-secondary text-[11px] mt-0.5">
                      Live business discovery & website verification engine
                      ready.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">
                      Database Sync Active
                    </p>
                    <p className="text-text-secondary text-[11px] mt-0.5">
                      MySQL database (leadspark_db) initialized.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-border mx-1" />

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-slate-50 transition-colors"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white font-semibold text-sm shadow-sm">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="hidden text-left md:block">
              <p className="text-sm font-medium text-text-primary leading-none">
                {user?.full_name || "Business User"}
              </p>
              <p className="text-xs text-text-secondary mt-1 leading-none">
                {user?.email || "user@example.com"}
              </p>
            </div>
            <ChevronDown className="h-4 w-4 text-text-muted hidden md:block" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-white p-1.5 shadow-modal z-50">
              <div className="px-3 py-2 border-b border-border mb-1 md:hidden">
                <p className="text-sm font-semibold text-text-primary">
                  {user?.full_name}
                </p>
                <p className="text-xs text-text-secondary truncate">
                  {user?.email}
                </p>
              </div>

              {/* Admin Console option if user is admin */}
              {user?.role === "admin" && (
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/dashboard/admin");
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-emerald-700 hover:bg-emerald-50 transition-colors text-left font-medium"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Admin Console
                </button>
              )}

              <button
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate("/dashboard/settings");
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-primary-pale hover:text-primary transition-colors text-left"
              >
                <Settings className="h-4 w-4" />
                Account Settings
              </button>

              <button
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate("/dashboard/support");
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-primary-pale hover:text-primary transition-colors text-left"
              >
                <HelpCircle className="h-4 w-4" />
                Help & Support
              </button>

              <div className="h-px bg-border my-1" />

              <button
                onClick={() => {
                  setIsProfileOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#DC2626] hover:bg-rose-50 transition-colors text-left"
              >
                <LogOut className="h-4 w-4" />
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
