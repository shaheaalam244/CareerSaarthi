import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Save, User, MapPin, GraduationCap, Briefcase } from 'lucide-react';
import PageWrapper from '../../components/common/PageWrapper';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { INTEREST_OPTIONS, SKILL_OPTIONS } from '../../constants/assessment';

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  city: z.string().min(2, "City is required"),
  bio: z.string().max(200, "Bio too long").optional(),
});

export default function Profile() {
  const { user } = useAuthStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      city: user?.city || '',
      bio: "Aspiring professional exploring career paths in India.",
    }
  });

  const onSubmit = (data) => {
    console.log("Saving profile...", data);
    // Mock save
    alert("Profile saved successfully!");
  };

  return (
    <PageWrapper className="min-h-screen bg-white dark:bg-dark-900 pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-6 mb-12">
           <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-tr from-primary-600 to-accent-500 flex items-center justify-center text-white text-3xl font-extrabold shadow-xl">
              {user?.name?.[0] || 'U'}
           </div>
           <div>
              <h1 className="text-3xl font-heading font-extrabold text-slate-900 dark:text-white">Profile Settings</h1>
              <p className="text-slate-500 dark:text-slate-400">Manage your persona and preferences.</p>
           </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
          
          {/* Basic Info Section */}
          <div className="bg-slate-50 dark:bg-dark-800 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
              <User className="text-primary-600" /> Basic Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Input 
                label="Full Name" 
                {...register("name")}
                error={errors.name?.message}
              />
              <Input 
                label="Email Address" 
                {...register("email")}
                error={errors.email?.message}
                disabled
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="City / Region" 
                {...register("city")}
                error={errors.city?.message}
              />
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Brief Bio</label>
                <textarea 
                  {...register("bio")}
                  rows={1}
                  className="flex w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
          </div>

          {/* Interests & Skills (Read-only representation) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="p-8 bg-white dark:bg-dark-800 border-2 border-slate-100 dark:border-slate-800 rounded-[2.5rem]">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                   <Bookmark className="text-emerald-500" size={18} /> Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                   {INTEREST_OPTIONS.slice(0, 4).map(int => (
                     <span key={int} className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                       {int}
                     </span>
                   ))}
                   <span className="text-xs text-slate-400 flex items-center ml-2">+ More</span>
                </div>
             </div>
             
             <div className="p-8 bg-white dark:bg-dark-800 border-2 border-slate-100 dark:border-slate-800 rounded-[2.5rem]">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                   <Briefcase className="text-accent-500" size={18} /> Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                   {SKILL_OPTIONS.slice(0, 4).map(skill => (
                     <span key={skill} className="px-3 py-1 bg-accent-50 dark:bg-accent-900/10 text-accent-700 dark:text-accent-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                       {skill}
                     </span>
                   ))}
                   <span className="text-xs text-slate-400 flex items-center ml-2">+ More</span>
                </div>
             </div>
          </div>

          {/* Save Button Container */}
          <div className="flex justify-end pt-8 border-t border-slate-100 dark:border-slate-800">
             <Button type="submit" size="lg" className="w-full md:w-auto h-14">
                <Save className="mr-2" size={20} /> Save Changes
             </Button>
          </div>

        </form>

      </div>
    </PageWrapper>
  );
}

// Minimal Bookmark icon local definition if needed or import
function Bookmark({ className, size }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
    </svg>
  );
}
