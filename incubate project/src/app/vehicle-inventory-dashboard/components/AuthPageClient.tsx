'use client';

import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import DemoCredentials from './DemoCredentials';
import AppLogo from '@/components/ui/AppLogo';
import { Car, Shield, TrendingUp, Users } from 'lucide-react';

type AuthMode = 'login' | 'register';

export default function AuthPageClient() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [prefillEmail, setPrefillEmail] = useState('');
  const [prefillPassword, setPrefillPassword] = useState('');

  const handlePrefill = (email: string, password: string) => {
    setPrefillEmail(email);
    setPrefillPassword(password);
    setMode('login');
  };

  return (
    <div className="min-h-screen flex">
      {/* Brand Panel */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 bg-primary flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-64 h-64 rounded-full border-2 border-primary-foreground" />
          <div className="absolute top-40 right-32 w-40 h-40 rounded-full border border-primary-foreground" />
          <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full border border-primary-foreground" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <AppLogo size={44} />
            <span className="text-2xl font-bold text-white tracking-tight">AutoLot</span>
          </div>
          <p className="mt-3 text-blue-200 text-sm font-medium uppercase tracking-widest">
            Dealership Management Platform
          </p>
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white leading-tight">
            Your entire inventory,<br />
            <span className="text-accent">always in view.</span>
          </h1>
          <p className="mt-4 text-blue-200 text-base leading-relaxed max-w-sm">
            Track stock levels, process purchases, and manage your vehicle catalog — all from one professional dashboard built for dealership teams.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { icon: Car, label: 'Live Inventory', desc: 'Real-time stock counts' },
              { icon: Shield, label: 'Role-Based Access', desc: 'Admin & sales rep views' },
              { icon: TrendingUp, label: 'Purchase Tracking', desc: '7-day activity history' },
              { icon: Users, label: 'Team Ready', desc: 'Multi-user support' },
            ].map(item => (
              <div key={`feature-${item.label}`} className="flex items-start gap-3">
                <div className="p-2 bg-white/10 rounded-lg shrink-0">
                  <item.icon size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{item.label}</p>
                  <p className="text-blue-300 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-blue-400 text-xs">
          © 2026 AutoLot Inc. All rights reserved.
        </p>
      </div>

      {/* Form Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 bg-background overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <AppLogo size={36} />
            <span className="text-xl font-bold text-primary">AutoLot</span>
          </div>

          {/* Mode tabs */}
          <div className="flex bg-muted rounded-xl p-1 mb-8">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                mode === 'login' ?'bg-card text-foreground shadow-card' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                mode === 'register' ?'bg-card text-foreground shadow-card' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Create Account
            </button>
          </div>

          {mode === 'login' ? (
            <LoginForm prefillEmail={prefillEmail} prefillPassword={prefillPassword} />
          ) : (
            <RegisterForm onSuccess={() => setMode('login')} />
          )}

          <DemoCredentials onPrefill={handlePrefill} />
        </div>
      </div>
    </div>
  );
}