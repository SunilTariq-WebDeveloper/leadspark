import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { authService } from '../../services/authService';
import { KeyRound, Loader2, ArrowRight, RotateCw, CheckCircle2 } from 'lucide-react';

export const VerifyOtp = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const emailParam = searchParams.get('email') || '';

  const { setAuth } = useAuthStore();
  const { addToast } = useUIStore();

  const [email, setEmail] = useState(emailParam);
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(60);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 4) {
      addToast('Please enter the verification code sent to your email.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const response = await authService.verifyOtp({ email, otp_code: otpCode.trim() });
      setAuth(response.access_token, response.user);
      addToast('Email verified successfully! Welcome to LeadSpark.', 'success');
      navigate('/dashboard');
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Invalid verification code. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || !email) return;
    setIsResending(true);
    try {
      const res = await authService.resendOtp({ email, purpose: 'register' });
      addToast(res.message || 'A new verification code has been dispatched.', 'success');
      setCooldown(60);
    } catch (err) {
      const detail = err.response?.data?.detail;
      addToast(detail || 'Could not resend OTP. Please try again.', 'error');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-pale text-primary font-bold text-xl shadow-sm mb-3 border border-blue-100">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          Verify Your Email
        </h1>
        <p className="mt-1 text-xs text-text-secondary max-w-sm mx-auto">
          We sent a 6-digit verification code to <span className="font-semibold text-text-primary">{email || 'your email'}</span>.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-card rounded-2xl border border-border">
          <form className="space-y-4" onSubmit={handleVerify}>
            {/* Email field if not provided in URL */}
            {!emailParam && (
              <div>
                <label className="block text-xs font-semibold text-text-primary mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-sm text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            )}

            {/* OTP Code */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Enter 6-Digit Code
              </label>
              <input
                type="text"
                maxLength={8}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="123456"
                className="w-full text-center tracking-[0.4em] font-mono font-bold text-2xl rounded-xl border border-border bg-[#F8FAFC] py-3 text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                autoFocus
              />
              <span className="text-[11px] text-text-muted mt-1.5 block text-center">
                Valid for 10 minutes.
              </span>
            </div>

            {/* Verify Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading || !otpCode}
                className="flex w-full justify-center items-center gap-2 rounded-xl bg-primary py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Verify & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Resend OTP */}
          <div className="mt-6 pt-5 border-t border-border flex items-center justify-between text-xs text-text-secondary">
            <span>Didn't receive the code?</span>
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={cooldown > 0 || isResending}
              className="font-semibold text-primary hover:underline disabled:opacity-50 disabled:hover:no-underline flex items-center gap-1"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend Code'}
            </button>
          </div>

          <div className="mt-4 text-center">
            <Link to="/login" className="text-xs font-medium text-text-muted hover:text-text-primary">
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

