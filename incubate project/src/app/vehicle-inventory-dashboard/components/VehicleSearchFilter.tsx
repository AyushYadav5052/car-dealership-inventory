'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Vehicle, VEHICLE_CATEGORIES, VEHICLE_MAKES, VehicleCategory } from '@/lib/mockData';
import { DashboardFilters } from './DashboardClient';

interface VehicleSearchFilterProps {
  filters: DashboardFilters;
  onFiltersChange: (f: DashboardFilters) => void;
  vehicles: Vehicle[];
}

const STOCK_STATUSES = ['In Stock', 'Low Stock', 'Out of Stock'];

export default function VehicleSearchFilter({ filters, onFiltersChange, vehicles }: VehicleSearchFilterProps) {
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);

  const activeFilterCount =
    filters.categories.length +
    filters.makes.length +
    filters.stockStatus.length +
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < 100000 ? 1 : 0);

  const toggleCategory = (cat: VehicleCategory) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    onFiltersChange({ ...filters, categories: next });
  };

  const toggleMake = (make: string) => {
    const next = filters.makes.includes(make)
      ? filters.makes.filter(m => m !== make)
      : [...filters.makes, make];
    onFiltersChange({ ...filters, makes: next });
  };

  const toggleStatus = (s: string) => {
    const next = filters.stockStatus.includes(s)
      ? filters.stockStatus.filter(x => x !== s)
      : [...filters.stockStatus, s];
    onFiltersChange({ ...filters, stockStatus: next });
  };

  const clearAll = () => {
    onFiltersChange({ search: '', categories: [], makes: [], minPrice: 0, maxPrice: 100000, stockStatus: [] });
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search by make, model, category, color…"
            value={filters.search}
            onChange={e => onFiltersChange({ ...filters, search: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 border border-input rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring hover:border-muted-foreground transition-shadow"
          />
          {filters.search && (
            <button
              onClick={() => onFiltersChange({ ...filters, search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setFilterPanelOpen(o => !o)}
          className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-all duration-150 ${
            filterPanelOpen || activeFilterCount > 0
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-card text-foreground border-input hover:border-muted-foreground'
          }`}
        >
          <SlidersHorizontal size={16} />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-0.5 px-1.5 py-0.5 bg-white/20 rounded-full text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
          <ChevronDown size={14} className={`transition-transform duration-200 ${filterPanelOpen ? 'rotate-180' : ''}`} />
        </button>

        {activeFilterCount > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1.5 px-3 py-2.5 text-sm text-danger hover:bg-danger/5 rounded-xl border border-danger/20 transition-all"
          >
            <X size={14} />
            Clear all
          </button>
        )}
      </div>

      {/* Filter Panel */}
      {filterPanelOpen && (
        <div className="bg-card border border-border rounded-xl p-5 slide-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Categories */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {VEHICLE_CATEGORIES.map(cat => (
                  <button
                    key={`filter-cat-${cat}`}
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                      filters.categories.includes(cat)
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-muted text-muted-foreground border-transparent hover:border-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Makes */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Make</p>
              <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto scrollbar-thin">
                {VEHICLE_MAKES.map(make => (
                  <button
                    key={`filter-make-${make}`}
                    onClick={() => toggleMake(make)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                      filters.makes.includes(make)
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-muted text-muted-foreground border-transparent hover:border-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {make}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock Status & Price */}
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Stock Status</p>
                <div className="flex flex-wrap gap-2">
                  {STOCK_STATUSES.map(s => (
                    <button
                      key={`filter-status-${s}`}
                      onClick={() => toggleStatus(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                        filters.stockStatus.includes(s)
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-muted text-muted-foreground border-transparent hover:border-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Price Range: ${filters.minPrice.toLocaleString()} – ${filters.maxPrice === 100000 ? '100,000+' : filters.maxPrice.toLocaleString()}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-6">Min</span>
                    <input
                      type="range"
                      min={0}
                      max={100000}
                      step={1000}
                      value={filters.minPrice}
                      onChange={e => onFiltersChange({ ...filters, minPrice: Number(e.target.value) })}
                      className="flex-1 accent-primary"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-6">Max</span>
                    <input
                      type="range"
                      min={0}
                      max={100000}
                      step={1000}
                      value={filters.maxPrice}
                      onChange={e => onFiltersChange({ ...filters, maxPrice: Number(e.target.value) })}
                      className="flex-1 accent-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active filter chips */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.categories.map(cat => (
            <span key={`chip-cat-${cat}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
              {cat}
              <button onClick={() => toggleCategory(cat)} className="hover:text-danger transition-colors"><X size={10} /></button>
            </span>
          ))}
          {filters.makes.map(make => (
            <span key={`chip-make-${make}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
              {make}
              <button onClick={() => toggleMake(make)} className="hover:text-danger transition-colors"><X size={10} /></button>
            </span>
          ))}
          {filters.stockStatus.map(s => (
            <span key={`chip-status-${s}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
              {s}
              <button onClick={() => toggleStatus(s)} className="hover:text-danger transition-colors"><X size={10} /></button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}