import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { ArrowRight, User, Mail, MapPin, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import PageWrapper from '../../components/common/PageWrapper';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  city: z.string().min(2, "Please enter your city"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    // Mocking API call
    setTimeout(() => {
      login({ name: data.name, email: data.email, city: data.city }, "mock-token");
      setIsLoading(false);
      navigate('/assessment'); // Take them to assessment after register
    }, 1500);
  };

  return (
    <PageWrapper className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-dark-900">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-dark-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
        
        {/* Left Side: Visual/Branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-600 to-primary-800 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

          <div className="relative z-10">
            <Link to="/" className="text-2xl font-heading font-bold tracking-tight mb-8 inline-block">
              Career<span className="text-white opacity-80">Sarthi</span>
            </Link>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Begin Your Journey <br /> to Success.
            </h2>
            <p className="text-primary-100 text-lg opacity-90 max-w-sm">
              Discover the career paths that align perfectly with your potential and the Indian job market.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                 <ArrowRight size={20} className="text-white" />
              </div>
              <p className="text-sm font-medium">Personalized AI Roadmaps</p>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
              <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center">
                 <ArrowRight size={20} className="text-white" />
              </div>
              <p className="text-sm font-medium">Realistic Salary Insights</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Create Account</h1>
            <p className="text-slate-500 dark:text-slate-400">
              Join CareerSarthi and start your free assessment.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                {...register("name")}
                error={errors.name?.message}
              />
              <Input
                label="City"
                placeholder="e.g. Lucknow"
                {...register("city")}
                error={errors.city?.message}
              />
            </div>

            <Input
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              {...register("email")}
              error={errors.email?.message}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                {...register("password")}
                error={errors.password?.message}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] p-2 text-slate-400 hover:text-primary-500 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword")}
              error={errors.confirmPassword?.message}
            />

            <div className="text-xs text-slate-500 dark:text-slate-400 py-2">
              By creating an account, you agree to our{' '}
              <Link to="/terms" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Terms of Service</Link> and{' '}
              <Link to="/privacy" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Privacy Policy</Link>.
            </div>

            <Button
              type="submit"
              variant="accent"
              className="w-full h-12"
              isLoading={isLoading}
            >
              Get Started Free <ArrowRight size={18} className="ml-2" />
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-700 text-center">
            <p className="text-slate-600 dark:text-slate-500 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-primary-600 dark:text-primary-400 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
