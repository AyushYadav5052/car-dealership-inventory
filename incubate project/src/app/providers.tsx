'use client';

import React from 'react';
import { AuthProvider } from '@/lib/authContext';
import { InventoryProvider } from '@/lib/inventoryContext';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <InventoryProvider>
        {children}
      </InventoryProvider>
    </AuthProvider>
  );
}