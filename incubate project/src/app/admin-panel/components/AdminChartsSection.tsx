'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useInventory } from '@/lib/inventoryContext';
import { PURCHASE_ACTIVITY } from '@/lib/mockData';

const StockByCategoryChart = dynamic(() => import('./StockByCategoryChart'), { ssr: false });
const PurchaseActivityChart = dynamic(() => import('./PurchaseActivityChart'), { ssr: false });

export default function AdminChartsSection() {
  const { vehicles } = useInventory();

  const stockByCategory = [
    'Sedan', 'SUV', 'Truck', 'Electric', 'Coupe', 'Hatchback', 'Convertible', 'Minivan'
  ]?.map(cat => ({
    category: cat,
    units: vehicles?.filter(v => v?.category === cat)?.reduce((s, v) => s + v?.quantity, 0),
  }));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-foreground">Stock by Category</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Units available per vehicle type</p>
        </div>
        <StockByCategoryChart data={stockByCategory} />
      </div>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-foreground">Purchase Activity</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Vehicles sold over the last 7 days</p>
        </div>
        <PurchaseActivityChart data={PURCHASE_ACTIVITY} />
      </div>
    </div>
  );
}