import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Mail, Key } from 'lucide-react';
import { useState } from 'react';

import PageWrapper from '../../components/common/PageWrapper';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
});

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const emailForm = useForm({
    resolver: zodResolver(emailSchema),
  });

  const otpForm = useForm({
    resolver: zodResolver(otpSchema),
  });

  const onEmailSubmit = async (data) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1500);
  };

  const onOtpSubmit = async (data) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <PageWrapper className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-dark-900">
      <div className="max-w-md w-full bg-white dark:bg-dark-800 rounded-3xl p-8 lg:p-10 shadow-2xl border border-slate-200 dark:border-slate-700">
        
        <div className="mb-8">
          <Link to="/login" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors mb-6 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Login
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {step === 1 ? 'Forgot Password?' : 'Reset Password'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {step === 1 
              ? "No worries, we'll send you reset instructions." 
              : "We've sent a 6-digit code to your email."}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.form
              key="email"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={emailForm.handleSubmit(onEmailSubmit)}
              className="space-y-6"
            >
              <Input
                label="Email Address"
                type="email"
                placeholder="name@example.com"
                {...emailForm.register("email")}
                error={emailForm.formState.errors.email?.message}
              />
              <Button
                type="submit"
                className="w-full h-12"
                isLoading={isLoading}
              >
                Send Code <ArrowRight size={18} className="ml-2" />
              </Button>
            </motion.form>
          ) : (
            <motion.form
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={otpForm.handleSubmit(onOtpSubmit)}
              className="space-y-6"
            >
              <Input
                label="6-Digit OTP"
                placeholder="000000"
                maxLength={6}
                {...otpForm.register("otp")}
                error={otpForm.formState.errors.otp?.message}
              />
              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
                {...otpForm.register("newPassword")}
                error={otpForm.formState.errors.newPassword?.message}
              />
              <Button
                type="submit"
                className="w-full h-12"
                isLoading={isLoading}
              >
                Reset Password <Key size={18} className="ml-2" />
              </Button>
              <div className="text-center">
                 <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                 >
                   Resend code
                 </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
