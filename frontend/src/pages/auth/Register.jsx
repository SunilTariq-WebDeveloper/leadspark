import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useUIStore } from '../../store/uiStore';
import { authService } from '../../services/authService';
import { User, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

export const Register = () => {
  const navigate = useNavigate();
  const { addToast } = useUIStore();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await authService.register(data);
      addToast(res.message || 'Verification code sent to your email!', 'success');
      // Pass email to OTP verification page
      navigate(`/verify-otp?email=${encodeURIComponent(data.email)}`);
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Registration failed. Please check your inputs.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-bold text-2xl shadow-md mb-3">
          ⚡
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Create Your <span className="text-primary font-black">LeadSpark</span> Account
        </h1>
        <p className="mt-1 text-xs text-text-secondary">
          Find high-converting local business prospects without websites.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-card rounded-2xl border border-border">
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  {...register('full_name', { required: 'Full name is required' })}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
                <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
              </div>
              {errors.full_name && (
                <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                  {errors.full_name.message}
                </span>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
                <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
              </div>
              {errors.email && (
                <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  {...register('password', { 
                    required: 'Password is required',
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
              {errors.password && (
                <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  {...register('confirm_password', { 
                    required: 'Please confirm your password',
                    validate: (value) => value === password || 'Passwords do not match'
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
                    <span>Creating Account & Sending OTP...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-border text-center text-xs text-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

