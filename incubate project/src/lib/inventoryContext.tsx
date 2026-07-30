'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Vehicle, MOCK_VEHICLES } from './mockData';

interface InventoryContextValue {
  vehicles: Vehicle[];
  addVehicle: (v: Omit<Vehicle, 'id' | 'addedDate'>) => void;
  updateVehicle: (id: string, updates: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
  purchaseVehicle: (id: string) => { success: boolean; error?: string };
  restockVehicle: (id: string, qty: number) => void;
}

const InventoryContext = createContext<InventoryContextValue | null>(null);

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_VEHICLES);

  const addVehicle = useCallback((v: Omit<Vehicle, 'id' | 'addedDate'>) => {
    // Backend integration point: POST /api/vehicles
    const newVehicle: Vehicle = {
      ...v,
      id: `veh-${String(Date.now()).slice(-6)}`,
      addedDate: new Date().toISOString().split('T')[0],
    };
    setVehicles(prev => [newVehicle, ...prev]);
  }, []);

  const updateVehicle = useCallback((id: string, updates: Partial<Vehicle>) => {
    // Backend integration point: PUT /api/vehicles/:id
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  }, []);

  const deleteVehicle = useCallback((id: string) => {
    // Backend integration point: DELETE /api/vehicles/:id
    setVehicles(prev => prev.filter(v => v.id !== id));
  }, []);

  const purchaseVehicle = useCallback((id: string) => {
    // Backend integration point: POST /api/vehicles/:id/purchase
    const vehicle = vehicles.find(v => v.id === id);
    if (!vehicle) return { success: false, error: 'Vehicle not found.' };
    if (vehicle.quantity === 0) return { success: false, error: 'This vehicle is out of stock.' };
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, quantity: v.quantity - 1 } : v));
    return { success: true };
  }, [vehicles]);

  const restockVehicle = useCallback((id: string, qty: number) => {
    // Backend integration point: POST /api/vehicles/:id/restock
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, quantity: v.quantity + qty } : v));
  }, []);

  return (
    <InventoryContext.Provider value={{ vehicles, addVehicle, updateVehicle, deleteVehicle, purchaseVehicle, restockVehicle }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('useInventory must be used within InventoryProvider');
  return ctx;
}