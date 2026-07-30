'use client';

import React, { useState } from 'react';
import { Vehicle, getStockStatus } from '@/lib/mockData';
import { useInventory } from '@/lib/inventoryContext';

import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { ShoppingCart, Edit, Car, Package, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

interface VehicleCardGridProps {
  vehicles: Vehicle[];
  isAdmin: boolean;
}

const ITEMS_PER_PAGE = 12;

export default function VehicleCardGrid({ vehicles, isAdmin }: VehicleCardGridProps) {
  const { purchaseVehicle } = useInventory();
  const [page, setPage] = useState(1);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);
  const [confirmPurchase, setConfirmPurchase] = useState<Vehicle | null>(null);

  const totalPages = Math.ceil(vehicles.length / ITEMS_PER_PAGE);
  const paged = vehicles.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handlePurchaseClick = (vehicle: Vehicle) => {
    if (vehicle.quantity === 0) return;
    setConfirmPurchase(vehicle);
  };

  const handleConfirmPurchase = async () => {
    if (!confirmPurchase) return;
    setPurchasingId(confirmPurchase.id);
    setConfirmPurchase(null);
    await new Promise(r => setTimeout(r, 500));
    // Backend integration point: POST /api/vehicles/:id/purchase
    const result = purchaseVehicle(confirmPurchase.id);
    if (result.success) {
      toast.success(`Purchase confirmed — ${confirmPurchase.year} ${confirmPurchase.make} ${confirmPurchase.model}`);
    } else {
      toast.error(result.error || 'Purchase failed. Please try again.');
    }
    setPurchasingId(null);
  };

  const formatPrice = (p: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p);

  if (vehicles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-2xl">
        <div className="p-4 bg-muted rounded-2xl mb-4">
          <Car size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">No vehicles found</h3>
        <p className="mt-2 text-sm text-muted-foreground text-center max-w-sm">
          No vehicles match your current filters. Try adjusting your search or clearing active filters to see all available inventory.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, vehicles.length)}</span> of{' '}
          <span className="font-semibold text-foreground">{vehicles.length}</span> vehicles
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-5">
        {paged.map(vehicle => {
          const status = getStockStatus(vehicle.quantity);
          const isOutOfStock = vehicle.quantity === 0;
          const isLowStock = vehicle.quantity > 0 && vehicle.quantity <= 2;
          const isPurchasing = purchasingId === vehicle.id;

          return (
            <div
              key={vehicle.id}
              className={`bg-card border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col ${
                isOutOfStock ? 'opacity-70' : ''
              } ${isLowStock ? 'border-warning/30' : 'border-border'}`}
            >
              {/* Vehicle visual header */}
              <div className={`h-36 flex items-center justify-center relative ${isOutOfStock ? 'bg-muted' : 'bg-gradient-to-br from-primary/5 to-primary/10'}`}>
                <Car size={56} className={isOutOfStock ? 'text-muted-foreground/40' : 'text-primary/30'} />
                <div className="absolute top-3 left-3">
                  <StatusBadge status={status} />
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: vehicle.colorHex }}
                    title={vehicle.color}
                  />
                </div>
                {isAdmin && (
                  <Link
                    href="/admin-panel"
                    className="absolute bottom-3 right-3 p-1.5 bg-white/90 hover:bg-white rounded-lg shadow-sm text-muted-foreground hover:text-primary transition-all duration-150"
                    title="Edit in Admin Panel"
                  >
                    <Edit size={14} />
                  </Link>
                )}
              </div>

              {/* Card body */}
              <div className="p-4 flex flex-col flex-1 gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-base font-bold text-foreground leading-tight">
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{vehicle.color}</p>
                    </div>
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-lg shrink-0">
                      {vehicle.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-foreground tabular-nums">{formatPrice(vehicle.price)}</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Package size={12} />
                    <span className={`font-semibold ${isOutOfStock ? 'text-danger' : isLowStock ? 'text-warning' : 'text-success'}`}>
                      {vehicle.quantity} {vehicle.quantity === 1 ? 'unit' : 'units'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground font-mono">VIN: {vehicle.vin.slice(0, 10)}…</p>

                <button
                  onClick={() => handlePurchaseClick(vehicle)}
                  disabled={isOutOfStock || isPurchasing}
                  className={`w-full mt-auto flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-95 ${
                    isOutOfStock
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'bg-primary text-primary-foreground hover:opacity-90'
                  } disabled:cursor-not-allowed`}
                >
                  {isPurchasing ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Processing…
                    </>
                  ) : isOutOfStock ? (
                    'Out of Stock'
                  ) : (
                    <>
                      <ShoppingCart size={14} />
                      Purchase Vehicle
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={`page-${p}`}
              onClick={() => setPage(p)}
              className={`w-9 h-9 text-sm font-semibold rounded-lg transition-all duration-150 ${
                p === page ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-foreground border border-border'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}

      <ConfirmModal
        isOpen={!!confirmPurchase}
        onClose={() => setConfirmPurchase(null)}
        onConfirm={handleConfirmPurchase}
        title="Confirm Vehicle Purchase"
        description={confirmPurchase
          ? `You are about to purchase 1 unit of the ${confirmPurchase.year} ${confirmPurchase.make} ${confirmPurchase.model} at ${formatPrice(confirmPurchase.price)}. This will reduce the available stock by 1.`
          : ''}
        confirmLabel="Confirm Purchase"
      />
    </div>
  );
}