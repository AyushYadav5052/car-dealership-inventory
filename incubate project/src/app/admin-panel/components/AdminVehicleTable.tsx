'use client';

import React, { useState, useMemo } from 'react';
import { useInventory } from '@/lib/inventoryContext';
import { Vehicle, getStockStatus } from '@/lib/mockData';
import StatusBadge from '@/components/ui/StatusBadge';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Edit2, Trash2, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

interface AdminVehicleTableProps {
  onEdit: (v: Vehicle) => void;
  onRestock: (v: Vehicle) => void;
  onDelete: (v: Vehicle) => void;
}

type SortKey = keyof Pick<Vehicle, 'make' | 'model' | 'year' | 'category' | 'price' | 'quantity'>;
type SortDir = 'asc' | 'desc';

const PAGE_SIZES = [10, 20, 50];

export default function AdminVehicleTable({ onEdit, onRestock, onDelete }: AdminVehicleTableProps) {
  const { vehicles } = useInventory();
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('make');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return vehicles.filter(v =>
      !q ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.year.toString().includes(q) ||
      v.vin.toLowerCase().includes(q)
    );
  }, [vehicles, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === 'number' ? av - (bv as number) : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize);

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === paged.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paged.map(v => v.id)));
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={12} className="text-muted-foreground/50" />;
    return sortDir === 'asc' ? <ArrowUp size={12} className="text-primary" /> : <ArrowDown size={12} className="text-primary" />;
  };

  const formatPrice = (p: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p);

  const COLUMNS: { key: SortKey; label: string }[] = [
    { key: 'make', label: 'Make' },
    { key: 'model', label: 'Model' },
    { key: 'year', label: 'Year' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'quantity', label: 'Stock' },
  ];

  return (
    <div className="space-y-4">
      {/* Table controls */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search vehicles by make, model, VIN…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-4 py-2.5 border border-input rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring hover:border-muted-foreground transition-shadow"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Rows:</span>
          <select
            value={pageSize}
            onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
            className="border border-input rounded-lg px-2 py-2 text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {PAGE_SIZES.map(s => (
              <option key={`ps-${s}`} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-4 py-3 bg-primary/5 border border-primary/20 rounded-xl slide-up">
          <span className="text-sm font-semibold text-primary">{selected.size} vehicle{selected.size > 1 ? 's' : ''} selected</span>
          <div className="flex-1" />
          <button
            onClick={() => setSelected(new Set())}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Deselect all
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm min-w-[800px]">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={paged.length > 0 && selected.size === paged.length}
                    onChange={toggleAll}
                    className="w-4 h-4 accent-primary rounded"
                  />
                </th>
                {COLUMNS.map(col => (
                  <th
                    key={`th-${col.key}`}
                    className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground transition-colors select-none"
                    onClick={() => handleSort(col.key)}
                  >
                    <div className="flex items-center gap-1.5">
                      {col.label}
                      <SortIcon col={col.key} />
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Color</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">VIN</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Added</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paged.map(vehicle => {
                const status = getStockStatus(vehicle.quantity);
                const isSelected = selected.has(vehicle.id);
                return (
                  <tr
                    key={vehicle.id}
                    className={`transition-colors ${isSelected ? 'bg-primary/5' : 'hover:bg-muted/40'}`}
                  >
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(vehicle.id)}
                        className="w-4 h-4 accent-primary rounded"
                      />
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-foreground">{vehicle.make}</td>
                    <td className="px-4 py-3.5 text-foreground">{vehicle.model}</td>
                    <td className="px-4 py-3.5 tabular-nums text-muted-foreground">{vehicle.year}</td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-lg">
                        {vehicle.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 tabular-nums font-semibold text-foreground">{formatPrice(vehicle.price)}</td>
                    <td className="px-4 py-3.5">
                      <span className={`tabular-nums font-bold text-sm ${vehicle.quantity === 0 ? 'text-danger' : vehicle.quantity <= 2 ? 'text-warning' : 'text-success'}`}>
                        {vehicle.quantity}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3.5 h-3.5 rounded-full border border-border/50 shrink-0"
                          style={{ backgroundColor: vehicle.colorHex }}
                        />
                        <span className="text-muted-foreground text-xs truncate max-w-[80px]">{vehicle.color}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">{vehicle.vin.slice(0, 12)}…</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={status} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">{vehicle.addedDate}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 justify-end">
                        <button
                          onClick={() => onRestock(vehicle)}
                          title="Restock this vehicle"
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-success hover:bg-success/10 transition-all duration-150"
                        >
                          <RefreshCw size={14} />
                        </button>
                        <button
                          onClick={() => onEdit(vehicle)}
                          title="Edit vehicle details"
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-150"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => onDelete(vehicle)}
                          title="Delete vehicle — this cannot be undone"
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-danger hover:bg-danger/10 transition-all duration-150"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty state */}
        {paged.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-muted-foreground text-sm">No vehicles match your search. Try a different query.</p>
          </div>
        )}

        {/* Pagination footer */}
        <div className="px-5 py-3 border-t border-border bg-muted/20 flex items-center justify-between gap-4 flex-wrap">
          <p className="text-xs text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{Math.min((page - 1) * pageSize + 1, sorted.length)}–{Math.min(page * pageSize, sorted.length)}</span> of{' '}
            <span className="font-semibold text-foreground">{sorted.length}</span> vehicles
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={`admin-page-${p}`}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 text-xs font-semibold rounded-lg transition-all ${p === page ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-foreground border border-border'}`}
                >
                  {p}
                </button>
              );
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || totalPages === 0}
              className="p-1.5 rounded-lg border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}