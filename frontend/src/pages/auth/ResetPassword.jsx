import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useUIStore } from '../../store/uiStore';
import { authService } from '../../services/authService';
import { KeyRound, Lock, Loader2, ArrowRight } from 'lucide-react';

export const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const emailParam = searchParams.get('email') || '';

  const { addToast } = useUIStore();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      email: emailParam,
      otp_code: '',
      new_password: '',
      confirm_password: ''
    }
  });

  const newPassword = watch('new_password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await authService.resetPassword(data);
      addToast(res.message || 'Password reset successfully! You can now log in.', 'success');
      navigate('/login');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Could not reset password. Check your OTP code.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-pale text-primary font-bold text-xl shadow-sm mb-3 border border-blue-100">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Set New Password
        </h1>
        <p className="mt-1 text-xs text-text-secondary max-w-sm mx-auto">
          Enter the reset code sent to your email and your new password.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-card rounded-2xl border border-border">
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Account Email
              </label>
              <input
                type="email"
                {...register('email', { required: 'Email is required' })}
                placeholder="name@company.com"
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
              />
            </div>

            {/* OTP Code */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Verification Code (from Email)
              </label>
              <input
                type="text"
                {...register('otp_code', { required: 'Verification code is required' })}
                placeholder="6-digit code"
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary font-mono tracking-widest text-center focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  {...register('new_password', { 
                    required: 'New password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
                <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
              </div>
              {errors.new_password && (
                <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                  {errors.new_password.message}
                </span>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  {...register('confirm_password', { 
                    required: 'Please confirm password',
                    validate: (value) => value === newPassword || 'Passwords do not match'
                  })}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
                <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
              </div>
              {errors.confirm_password && (
                <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                  {errors.confirm_password.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Resetting Password...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-border text-center">
            <Link to="/login" className="text-xs font-medium text-text-secondary hover:text-text-primary">
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

