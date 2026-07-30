'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/authContext';
import { Eye, EyeOff, Loader2, Mail, Lock, User, Shield } from 'lucide-react';

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'user' | 'admin';
  agreeTerms: boolean;
}

interface RegisterFormProps {
  onSuccess: () => void;
}

export default function RegisterForm({ onSuccess }: RegisterFormProps) {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [authError, setAuthError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', role: 'user', agreeTerms: false },
  });

  const password = watch('password');

  const onSubmit = async (data: RegisterFormValues) => {
    setAuthError('');
    const result = await registerUser(data.name, data.email, data.password, data.role);
    if (!result.success) {
      setAuthError(result.error || 'Registration failed. Please try again.');
      return;
    }
    router.push('/vehicle-inventory-dashboard');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <h2 className="text-2xl font-bold text-foreground">Create your account</h2>
        <p className="mt-1 text-sm text-muted-foreground">Join your dealership team on AutoLot</p>
      </div>

      {authError && (
        <div className="p-3 bg-danger/10 border border-danger/20 rounded-xl text-sm text-danger fade-in">
          {authError}
        </div>
      )}

      <div className="space-y-1">
        <label htmlFor="reg-name" className="block text-sm font-medium text-foreground">Full Name</label>
        <div className="relative">
          <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring transition-shadow ${errors.name ? 'border-danger' : 'border-input hover:border-muted-foreground'}`}
            {...register('name', { required: 'Full name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })}
          />
        </div>
        {errors.name && <p className="text-xs text-danger mt-1">{errors.name.message}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="reg-email" className="block text-sm font-medium text-foreground">Work Email</label>
        <div className="relative">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            placeholder="you@autolot.com"
            className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring transition-shadow ${errors.email ? 'border-danger' : 'border-input hover:border-muted-foreground'}`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
        </div>
        {errors.email && <p className="text-xs text-danger mt-1">{errors.email.message}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="reg-password" className="block text-sm font-medium text-foreground">Password</label>
        <p className="text-xs text-muted-foreground">Minimum 8 characters with at least one uppercase letter</p>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            id="reg-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Create a strong password"
            className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring transition-shadow ${errors.password ? 'border-danger' : 'border-input hover:border-muted-foreground'}`}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'Password must be at least 8 characters' },
              pattern: { value: /[A-Z]/, message: 'Password must contain at least one uppercase letter' },
            })}
          />
          <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && <p className="text-xs text-danger mt-1">{errors.password.message}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="reg-confirm" className="block text-sm font-medium text-foreground">Confirm Password</label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            id="reg-confirm"
            type={showConfirm ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repeat your password"
            className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring transition-shadow ${errors.confirmPassword ? 'border-danger' : 'border-input hover:border-muted-foreground'}`}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: v => v === password || 'Passwords do not match',
            })}
          />
          <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.confirmPassword && <p className="text-xs text-danger mt-1">{errors.confirmPassword.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-foreground">Account Role</label>
        <p className="text-xs text-muted-foreground">Select your access level — Admin accounts can manage inventory</p>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {(['user', 'admin'] as const).map(roleOption => (
            <label key={`role-${roleOption}`} className="cursor-pointer">
              <input type="radio" value={roleOption} className="sr-only" {...register('role')} />
              <div className={`flex items-center gap-2 p-3 border-2 rounded-xl transition-all ${watch('role') === roleOption ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground'}`}>
                <Shield size={16} className={watch('role') === roleOption ? 'text-primary' : 'text-muted-foreground'} />
                <span className={`text-sm font-semibold capitalize ${watch('role') === roleOption ? 'text-primary' : 'text-muted-foreground'}`}>
                  {roleOption === 'user' ? 'Sales Rep' : 'Admin'}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-1">
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 accent-primary rounded mt-0.5 shrink-0"
            {...register('agreeTerms', { required: 'You must agree to the terms to continue' })}
          />
          <span className="text-sm text-muted-foreground">
            I agree to the{' '}
            <span className="text-primary font-medium cursor-pointer hover:underline">Terms of Service</span>
            {' '}and{' '}
            <span className="text-primary font-medium cursor-pointer hover:underline">Privacy Policy</span>
          </span>
        </label>
        {errors.agreeTerms && <p className="text-xs text-danger">{errors.agreeTerms.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 active:scale-95 transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Creating account…
          </>
        ) : (
          'Create Account'
        )}
      </button>
    </form>
  );
}