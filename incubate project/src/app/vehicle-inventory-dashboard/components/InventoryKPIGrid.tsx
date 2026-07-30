import React from 'react';
import { Vehicle } from '@/lib/mockData';
import {
  Car,
  Package,
  AlertTriangle,
  TrendingDown,
  LayoutGrid,
  DollarSign,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface InventoryKPIGridProps {
  vehicles: Vehicle[];
}

export default function InventoryKPIGrid({ vehicles }: InventoryKPIGridProps) {
  const totalVehicles = vehicles.length;
  const totalUnits = vehicles.reduce((s, v) => s + v.quantity, 0);
  const outOfStock = vehicles.filter(v => v.quantity === 0).length;
  const lowStock = vehicles.filter(v => v.quantity > 0 && v.quantity <= 2).length;
  const categories = new Set(vehicles.map(v => v.category)).size;
  const totalValue = vehicles.reduce((s, v) => s + v.price * v.quantity, 0);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const cards = [
    {
      id: 'kpi-total-vehicles',
      label: 'Total Models',
      value: totalVehicles.toString(),
      sub: 'Distinct vehicle listings',
      icon: Car,
      color: 'text-primary',
      bg: 'bg-primary/8',
      span: 'col-span-1 md:col-span-2 xl:col-span-1',
      hero: false,
    },
    {
      id: 'kpi-units-stock',
      label: 'Units in Stock',
      value: totalUnits.toString(),
      sub: 'Total available to sell',
      icon: Package,
      color: 'text-success',
      bg: 'bg-success/8',
      span: 'col-span-1',
      hero: false,
    },
    {
      id: 'kpi-out-of-stock',
      label: 'Out of Stock',
      value: outOfStock.toString(),
      sub: `${outOfStock > 0 ? 'Needs restocking now' : 'All models available'}`,
      icon: TrendingDown,
      color: outOfStock > 0 ? 'text-danger' : 'text-muted-foreground',
      bg: outOfStock > 0 ? 'bg-danger/8' : 'bg-muted',
      span: 'col-span-1',
      hero: false,
      alert: outOfStock > 0,
    },
    {
      id: 'kpi-low-stock',
      label: 'Low Stock Alerts',
      value: lowStock.toString(),
      sub: 'Qty ≤ 2 — restock soon',
      icon: AlertTriangle,
      color: lowStock > 0 ? 'text-warning' : 'text-muted-foreground',
      bg: lowStock > 0 ? 'bg-warning-bg' : 'bg-muted',
      span: 'col-span-1',
      hero: false,
      alert: lowStock > 0,
    },
    {
      id: 'kpi-categories',
      label: 'Active Categories',
      value: categories.toString(),
      sub: 'Vehicle types stocked',
      icon: LayoutGrid,
      color: 'text-info',
      bg: 'bg-info-bg',
      span: 'col-span-1',
      hero: false,
    },
    {
      id: 'kpi-value',
      label: 'Total Inventory Value',
      value: formatCurrency(totalValue),
      sub: 'At listed retail prices',
      icon: DollarSign,
      color: 'text-primary',
      bg: 'bg-primary/8',
      span: 'col-span-1 md:col-span-2 xl:col-span-1',
      hero: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map(card => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`${card.span} bg-card border rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-200 ${card.alert ? 'border-danger/30' : 'border-border'}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className={`p-2 rounded-lg ${card.bg}`}>
                <Icon size={18} className={card.color} />
              </div>
              {card.alert && (
                <span className="w-2 h-2 rounded-full bg-danger animate-pulse shrink-0 mt-1" />
              )}
            </div>
            <div className="mt-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide leading-none">
                {card.label}
              </p>
              <p className={`mt-1.5 text-2xl font-bold tabular-nums ${card.alert ? (card.color) : 'text-foreground'}`}>
                {card.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{card.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}