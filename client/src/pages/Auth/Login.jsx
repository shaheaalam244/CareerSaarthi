import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import PageWrapper from '../../components/common/PageWrapper';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    // Mocking API call
    setTimeout(() => {
      login({ name: "Demo Student", email: data.email }, "mock-token");
      setIsLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <PageWrapper className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-dark-900">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-dark-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
        
        {/* Left Side: Visual/Branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-primary-600 to-indigo-800 text-white relative overflow-hidden">
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

          <div className="relative z-10">
            <Link to="/" className="text-2xl font-heading font-bold tracking-tight mb-8 inline-block">
              Career<span className="text-white opacity-80">Sarthi</span>
            </Link>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Welcome Back to Your <br /> Future Path.
            </h2>
            <p className="text-primary-100 text-lg opacity-90 max-w-sm">
              Log in to continue your journey and explore personalized career insights.
            </p>
          </div>

          <div className="relative z-10">
            <div className="flex -space-x-2 mb-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-primary-700 bg-primary-500 flex items-center justify-center font-bold text-xs ring-2 ring-primary-600">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-primary-700 bg-slate-800 flex items-center justify-center font-bold text-xs ring-2 ring-primary-600">
                +2k
              </div>
            </div>
            <p className="text-sm font-medium text-primary-200">
              Join 25,000+ students from Tier 2/3 cities across India.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Login</h1>
            <p className="text-slate-500 dark:text-slate-400">
              Enter your credentials to access your account
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                autoComplete="current-password"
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

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 transition-all cursor-pointer" />
                <span className="text-slate-600 dark:text-slate-400 group-hover:text-primary-600 transition-colors">Remember me</span>
              </label>
              <Link to="/forgot-password" size="sm" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12"
              isLoading={isLoading}
            >
              Sign In <ArrowRight size={18} className="ml-2" />
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-700 text-center">
            <p className="text-slate-600 dark:text-slate-500 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-primary-600 dark:text-primary-400 hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
