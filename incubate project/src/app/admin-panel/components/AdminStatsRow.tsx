import React from 'react';
import { useInventory } from '@/lib/inventoryContext';

import { Car, Package, AlertTriangle, TrendingDown, DollarSign } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


export default function AdminStatsRow() {
  const { vehicles } = useInventory();

  const totalVehicles = vehicles.length;
  const totalUnits = vehicles.reduce((s, v) => s + v.quantity, 0);
  const outOfStock = vehicles.filter(v => v.quantity === 0).length;
  const lowStock = vehicles.filter(v => v.quantity > 0 && v.quantity <= 2).length;
  const totalValue = vehicles.reduce((s, v) => s + v.price * v.quantity, 0);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }).format(val);

  const stats = [
    { id: 'stat-models', label: 'Total Models', value: totalVehicles.toString(), icon: Car, color: 'text-primary', bg: 'bg-primary/8' },
    { id: 'stat-units', label: 'Total Units', value: totalUnits.toString(), icon: Package, color: 'text-success', bg: 'bg-success/8' },
    { id: 'stat-oos', label: 'Out of Stock', value: outOfStock.toString(), icon: TrendingDown, color: outOfStock > 0 ? 'text-danger' : 'text-muted-foreground', bg: outOfStock > 0 ? 'bg-danger/8' : 'bg-muted', alert: outOfStock > 0 },
    { id: 'stat-low', label: 'Low Stock', value: lowStock.toString(), icon: AlertTriangle, color: lowStock > 0 ? 'text-warning' : 'text-muted-foreground', bg: lowStock > 0 ? 'bg-warning-bg' : 'bg-muted', alert: lowStock > 0 },
    { id: 'stat-value', label: 'Inventory Value', value: formatCurrency(totalValue), icon: DollarSign, color: 'text-primary', bg: 'bg-primary/8' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {stats.map(stat => {
        const Icon = stat.icon;
        return (
          <div key={stat.id} className={`bg-card border rounded-xl p-4 shadow-card flex items-center gap-4 ${stat.alert ? 'border-danger/30' : 'border-border'}`}>
            <div className={`p-2.5 rounded-xl ${stat.bg} shrink-0`}>
              <Icon size={18} className={stat.color} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide truncate">{stat.label}</p>
              <p className={`text-xl font-bold tabular-nums mt-0.5 ${stat.alert ? stat.color : 'text-foreground'}`}>{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}