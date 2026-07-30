'use client';

import React, { useState, useMemo } from 'react';
import { useInventory } from '@/lib/inventoryContext';
import { useAuth } from '@/lib/authContext';
import { getStockStatus, VEHICLE_CATEGORIES, VehicleCategory } from '@/lib/mockData';
import InventoryKPIGrid from './InventoryKPIGrid';
import VehicleSearchFilter from './VehicleSearchFilter';
import VehicleCardGrid from './VehicleCardGrid';

export interface DashboardFilters {
  search: string;
  categories: VehicleCategory[];
  makes: string[];
  minPrice: number;
  maxPrice: number;
  stockStatus: string[];
}

export default function DashboardClient() {
  const { vehicles } = useInventory();
  const { user } = useAuth();

  const [filters, setFilters] = useState<DashboardFilters>({
    search: '',
    categories: [],
    makes: [],
    minPrice: 0,
    maxPrice: 100000,
    stockStatus: [],
  });

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      const searchLower = filters.search.toLowerCase();
      if (searchLower) {
        const matchesSearch =
          v.make.toLowerCase().includes(searchLower) ||
          v.model.toLowerCase().includes(searchLower) ||
          v.category.toLowerCase().includes(searchLower) ||
          v.year.toString().includes(searchLower) ||
          v.color.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }
      if (filters.categories.length > 0 && !filters.categories.includes(v.category)) return false;
      if (filters.makes.length > 0 && !filters.makes.includes(v.make)) return false;
      if (v.price < filters.minPrice || v.price > filters.maxPrice) return false;
      if (filters.stockStatus.length > 0) {
        const status = getStockStatus(v.quantity);
        if (!filters.stockStatus.includes(status)) return false;
      }
      return true;
    });
  }, [vehicles, filters]);

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vehicle Inventory</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {vehicles.length} vehicles across {VEHICLE_CATEGORIES.length} categories
            {user && <span> · Welcome back, <span className="font-semibold text-foreground">{user.name.split(' ')[0]}</span></span>}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-muted-foreground">Last updated</p>
          <p className="text-sm font-semibold text-foreground">Jul 29, 2026 · 2:30 PM</p>
        </div>
      </div>

      <InventoryKPIGrid vehicles={vehicles} />
      <VehicleSearchFilter filters={filters} onFiltersChange={setFilters} vehicles={vehicles} />
      <VehicleCardGrid vehicles={filteredVehicles} isAdmin={user?.role === 'admin'} />
    </div>
  );
}