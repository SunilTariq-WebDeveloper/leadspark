import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../../store/uiStore';
import { authService } from '../../services/authService';
import { 
  Mail, 
  KeyRound, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Loader2, 
  RotateCw,
  Eye,
  EyeOff,
  ShieldCheck
} from 'lucide-react';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const { addToast } = useUIStore();

  // Sequential Step: 1 = Email, 2 = OTP, 3 = New Password, 4 = Success
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // Countdown timer for OTP resend (45 seconds)
  const [countdown, setCountdown] = useState(0);

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: '',
      otp_code: '',
      new_password: '',
      confirm_password: ''
    }
  });

  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // STEP 1: Request Password Reset OTP
  const handleRequestOtp = async (data) => {
    setIsLoading(true);
    try {
      const trimmedEmail = data.email.trim().toLowerCase();
      const res = await authService.forgotPassword({ email: trimmedEmail });
      setEmail(trimmedEmail);
      setStep(2);
      setCountdown(45);
      addToast(res.message || 'Reset code sent to your email address.', 'success');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Could not send reset code. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 2: Verify Reset OTP
  const handleVerifyOtp = async (data) => {
    setIsLoading(true);
    try {
      const code = data.otp_code.trim();
      await authService.verifyResetOtp({
        email,
        otp_code: code
      });
      setOtpCode(code);
      setStep(3);
      addToast('Code verified successfully. Now choose your new password.', 'success');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Invalid or expired verification code.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Resend OTP in Step 2
  const handleResendOtp = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    try {
      const res = await authService.resendOtp({
        email,
        purpose: 'reset_password'
      });
      setCountdown(45);
      addToast(res.message || 'A new verification code has been dispatched.', 'success');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Failed to resend code. Please wait before retrying.', 'error');
    } finally {
      setIsResending(false);
    }
  };

  // STEP 3: Reset Password
  const handleResetPassword = async (data) => {
    if (data.new_password !== data.confirm_password) {
      addToast('Passwords do not match.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword({
        email,
        otp_code: otpCode,
        new_password: data.new_password,
        confirm_password: data.confirm_password
      });
      setStep(4);
      addToast('Password reset successfully!', 'success');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Failed to update password. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const stepTitles = [
    { num: 1, label: 'Email' },
    { num: 2, label: 'Verify Code' },
    { num: 3, label: 'New Password' },
    { num: 4, label: 'Done' }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-bold text-xl shadow-md mb-3">
          ⚡
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Password Recovery
        </h1>
        <p className="mt-1 text-xs text-text-secondary">
          Reset your LeadSpark account password securely in a few simple steps.
        </p>
      </div>

      {/* Main Form Container */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-card rounded-2xl border border-border">
          {/* Sequential Step Indicator */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
            {stepTitles.map((s, idx) => {
              const isPassed = step > s.num;
              const isCurrent = step === s.num;
              return (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isPassed
                          ? 'bg-emerald-600 text-white'
                          : isCurrent
                          ? 'bg-primary text-white ring-4 ring-blue-100'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                    </div>
                    <span
                      className={`text-[10px] mt-1 font-semibold ${
                        isCurrent ? 'text-primary' : isPassed ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {idx < stepTitles.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 transition-all ${
                        step > s.num ? 'bg-emerald-500' : 'bg-slate-200'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Form Step Body with Framer Motion animations */}
          <AnimatePresence mode="wait">
            {/* STEP 1: Enter Email */}
            {step === 1 && (
              <motion.form
                key="step-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit(handleRequestOtp)}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-text-primary mb-1">
                    Your Account Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      {...register('email', {
                        required: 'Email address is required',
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

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Verification Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Reset Code</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}

            {/* STEP 2: Enter Verification Code */}
            {step === 2 && (
              <motion.form
                key="step-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit(handleVerifyOtp)}
                className="space-y-4"
              >
                <div className="bg-primary-pale border border-blue-100 rounded-xl p-3 text-xs text-text-secondary flex items-start justify-between">
                  <div>
                    <span className="font-semibold text-primary">Code sent to:</span>
                    <p className="font-medium text-text-primary mt-0.5 truncate max-w-[220px]">
                      {email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-primary hover:underline text-[11px] font-semibold"
                  >
                    Change Email
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-primary mb-1">
                    6-Digit Verification Code
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={8}
                      {...register('otp_code', {
                        required: 'Verification code is required',
                        minLength: {
                          value: 4,
                          message: 'Please enter the full verification code'
                        }
                      })}
                      placeholder="123456"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-center text-lg tracking-widest text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-bold"
                    />
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                  </div>
                  {errors.otp_code && (
                    <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                      {errors.otp_code.message}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-text-muted">Didn't receive the code?</span>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={countdown > 0 || isResending}
                    className="font-semibold text-primary hover:underline disabled:opacity-50 disabled:no-underline flex items-center gap-1"
                  >
                    {isResending ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <RotateCw className="w-3 h-3" />
                    )}
                    <span>
                      {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend Code'}
                    </span>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify Code</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}

            {/* STEP 3: Set New Password */}
            {step === 3 && (
              <motion.form
                key="step-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit(handleResetPassword)}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-text-primary mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...register('new_password', {
                        required: 'New password is required',
                        minLength: {
                          value: 6,
                          message: 'Password must be at least 6 characters'
                        }
                      })}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                    />
                    <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.new_password && (
                    <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                      {errors.new_password.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-primary mb-1">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      {...register('confirm_password', {
                        required: 'Please confirm your password',
                        validate: (val) =>
                          val === watch('new_password') || 'Passwords do not match'
                      })}
                      placeholder="Re-enter password"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                    />
                    <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirm_password && (
                    <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                      {errors.confirm_password.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Updating Password...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Set New Password</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}

            {/* STEP 4: Success Message & Return to Login */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="text-center py-4 space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">
                  Password Reset Successful!
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed max-w-sm mx-auto">
                  Your password has been securely updated. A confirmation email has been dispatched. You can now sign in with your new credentials.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
                  >
                    <span>Return to Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Navigation */}
          {step !== 4 && (
            <div className="mt-6 pt-5 border-t border-border text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
