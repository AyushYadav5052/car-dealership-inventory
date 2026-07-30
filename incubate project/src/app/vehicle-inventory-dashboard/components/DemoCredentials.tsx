'use client';

import React, { useState } from 'react';
import { DEMO_CREDENTIALS } from '@/lib/mockData';
import { Copy, Check, KeyRound } from 'lucide-react';

interface DemoCredentialsProps {
  onPrefill: (email: string, password: string) => void;
}

export default function DemoCredentials({ onPrefill }: DemoCredentialsProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="mt-8 border border-border rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-muted/60 border-b border-border">
        <KeyRound size={14} className="text-muted-foreground" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Demo Accounts</span>
      </div>
      <div className="divide-y divide-border">
        {DEMO_CREDENTIALS.map(cred => (
          <div key={`demo-${cred.role}`} className="px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cred.role === 'Admin' ? 'bg-accent/20 text-warning' : 'bg-primary/10 text-primary'}`}>
                {cred.role}
              </span>
              <button
                onClick={() => onPrefill(cred.email, cred.password)}
                className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors px-2 py-1 rounded hover:bg-primary/5"
              >
                Use this account →
              </button>
            </div>
            <div className="space-y-1">
              {[
                { label: 'Email', value: cred.email, key: `${cred.role}-email` },
                { label: 'Password', value: cred.password, key: `${cred.role}-pw` },
              ].map(field => (
                <div key={field.key} className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground w-14 shrink-0">{field.label}:</span>
                  <span className="text-xs font-mono text-foreground flex-1 truncate">{field.value}</span>
                  <button
                    onClick={() => handleCopy(field.value, field.key)}
                    className="p-1 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground shrink-0"
                    aria-label={`Copy ${field.label}`}
                  >
                    {copiedField === field.key ? <Check size={12} className="text-success" /> : <Copy size={12} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}