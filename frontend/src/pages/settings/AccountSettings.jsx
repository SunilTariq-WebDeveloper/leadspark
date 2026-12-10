import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { authService } from '../../services/authService';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Lock, 
  Bell, 
  Trash2, 
  Check, 
  ShieldAlert, 
  Camera, 
  Loader2,
  Mail
} from 'lucide-react';

export const AccountSettings = () => {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuthStore();
  const { addToast } = useUIStore();

  const [activeTab, setActiveTab] = useState('profile');

  // Profile Form
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [profileImage, setProfileImage] = useState(user?.profile_image || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Password Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Notification Preferences
  const [notifPrefs, setNotifPrefs] = useState(
    user?.notification_preferences || {
      email_alerts: true,
      lead_updates: true,
      weekly_digest: false
    }
  );
  const [isSavingPrefs, setIsSavingPrefs] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      addToast('Name cannot be empty.', 'error');
      return;
    }

    try {
      setIsUpdatingProfile(true);
      const res = await authService.updateProfile({
        full_name: fullName.trim(),
        profile_image: profileImage
      });
      updateUser({ full_name: res.full_name, profile_image: res.profile_image });
      addToast('Profile updated successfully!', 'success');
    } catch {
      addToast('Failed to update profile.', 'error');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      addToast('New password must be at least 6 characters.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      addToast('New passwords do not match.', 'error');
      return;
    }

    try {
      setIsChangingPassword(true);
      await authService.changePassword({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword
      });
      addToast('Password changed successfully!', 'success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Could not change password.', 'error');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleSaveNotifications = async () => {
    try {
      setIsSavingPrefs(true);
      await authService.updateProfile({ notification_preferences: notifPrefs });
      updateUser({ notification_preferences: notifPrefs });
      addToast('Notification preferences saved!', 'success');
    } catch {
      addToast('Failed to save preferences.', 'error');
    } finally {
      setIsSavingPrefs(false);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmation = window.prompt(
      'Type "DELETE" to permanently erase your LeadSpark account and all saved leads:'
    );
    if (confirmation === 'DELETE') {
      try {
        await authService.deleteAccount();
        await logout();
        addToast('Your account was deleted permanently.', 'info');
        navigate('/register');
      } catch {
        addToast('Failed to delete account.', 'error');
      }
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      <div className="rounded-2xl bg-white p-6 border border-border shadow-card">
        <h1 className="text-xl md:text-2xl font-bold text-text-primary">
          Account Settings
        </h1>
        <p className="text-xs text-text-secondary mt-0.5">
          Manage your personal details, credentials, and notifications.
        </p>

        {/* Tabs */}
        <div className="flex border-b border-border mt-6 gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'profile'
                ? 'border-primary text-primary font-bold'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Profile Information
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'security'
                ? 'border-primary text-primary font-bold'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Password & Security
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'notifications'
                ? 'border-primary text-primary font-bold'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Notifications
          </button>
        </div>
      </div>

      {/* Tab 1: Profile */}
      {activeTab === 'profile' && (
        <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-6">
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="flex items-center gap-5 pb-4 border-b border-border">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white font-bold text-2xl shadow-sm">
                {fullName ? fullName.charAt(0).toUpperCase() : 'U'}
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary">{user?.full_name}</h3>
                <p className="text-xs text-text-secondary">{user?.email}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-1">
                  ✓ Verified Account
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full max-w-md rounded-xl border border-border bg-[#F8FAFC] py-2.5 px-3.5 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full max-w-md rounded-xl border border-border bg-slate-100 py-2.5 px-3.5 text-xs text-text-muted cursor-not-allowed font-medium"
              />
              <span className="text-[11px] text-text-muted mt-1 block">
                Contact support to update your registered email address.
              </span>
            </div>

            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {isUpdatingProfile ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Tab 2: Security & Change Password */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <h3 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              Change Password
            </h3>

            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-semibold text-text-primary mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 px-3.5 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-primary mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 px-3.5 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-primary mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 px-3.5 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isChangingPassword}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                {isChangingPassword ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <span>Update Password</span>
                )}
              </button>
            </form>
          </div>

          {/* Danger Zone: Delete Account */}
          <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-6 shadow-card">
            <h3 className="text-sm font-bold text-[#DC2626] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              Danger Zone
            </h3>
            <p className="text-xs text-text-secondary mt-1">
              Permanently delete your LeadSpark account, saved pipeline leads, and search history.
            </p>
            <button
              onClick={handleDeleteAccount}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-red-700 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete My Account</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Notifications */}
      {activeTab === 'notifications' && (
        <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-text-primary mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            Notification Preferences
          </h3>

          <div className="space-y-3 max-w-lg">
            <label className="flex items-start gap-3 p-3 rounded-xl border border-border hover:bg-slate-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={notifPrefs.email_alerts}
                onChange={(e) => setNotifPrefs({ ...notifPrefs, email_alerts: e.target.checked })}
                className="mt-1 h-4 w-4 rounded text-primary focus:ring-primary"
              />
              <div>
                <div className="text-xs font-semibold text-text-primary">Email Security Alerts</div>
                <div className="text-[11px] text-text-secondary">Get notified of password resets and OTP logins.</div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border border-border hover:bg-slate-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={notifPrefs.lead_updates}
                onChange={(e) => setNotifPrefs({ ...notifPrefs, lead_updates: e.target.checked })}
                className="mt-1 h-4 w-4 rounded text-primary focus:ring-primary"
              />
              <div>
                <div className="text-xs font-semibold text-text-primary">Lead Discovery Updates</div>
                <div className="text-[11px] text-text-secondary">Notifications when new businesses without websites appear in your saved queries.</div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border border-border hover:bg-slate-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={notifPrefs.weekly_digest}
                onChange={(e) => setNotifPrefs({ ...notifPrefs, weekly_digest: e.target.checked })}
                className="mt-1 h-4 w-4 rounded text-primary focus:ring-primary"
              />
              <div>
                <div className="text-xs font-semibold text-text-primary">Weekly Prospect Digest</div>
                <div className="text-[11px] text-text-secondary">Summary of trending niches and recommended local businesses to pitch.</div>
              </div>
            </label>
          </div>

          <button
            onClick={handleSaveNotifications}
            disabled={isSavingPrefs}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50"
          >
            {isSavingPrefs ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
            <span>Save Preferences</span>
          </button>
        </div>
      )}
    </div>
  );
};

