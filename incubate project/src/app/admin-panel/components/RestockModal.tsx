'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useInventory } from '@/lib/inventoryContext';
import { Vehicle } from '@/lib/mockData';
import { X, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface RestockModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: Vehicle | null;
}

interface RestockFormValues {
  quantity: number;
  notes: string;
}

export default function RestockModal({ isOpen, onClose, vehicle }: RestockModalProps) {
  const { restockVehicle } = useInventory();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RestockFormValues>({ defaultValues: { quantity: 1, notes: '' } });

  useEffect(() => {
    if (isOpen) reset({ quantity: 1, notes: '' });
  }, [isOpen, reset]);

  const qty = watch('quantity');

  const onSubmit = async (data: RestockFormValues) => {
    if (!vehicle) return;
    await new Promise(r => setTimeout(r, 500));
    // Backend integration point: POST /api/vehicles/:id/restock
    restockVehicle(vehicle.id, Number(data.quantity));
    toast.success(
      `Restocked ${data.quantity} unit${Number(data.quantity) > 1 ? 's' : ''} of ${vehicle.year} ${vehicle.make} ${vehicle.model}. New stock: ${vehicle.quantity + Number(data.quantity)}.`
    );
    onClose();
  };

  if (!isOpen || !vehicle) return null;

  const newTotal = vehicle.quantity + (Number(qty) || 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm fade-in"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-modal w-full max-w-md scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 rounded-xl">
              <RefreshCw size={18} className="text-success" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">Restock Vehicle</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-5" noValidate>
          {/* Current stock info */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-muted rounded-xl p-3 text-center">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Current</p>
              <p className={`text-xl font-bold tabular-nums mt-1 ${vehicle.quantity === 0 ? 'text-danger' : vehicle.quantity <= 2 ? 'text-warning' : 'text-success'}`}>
                {vehicle.quantity}
              </p>
            </div>
            <div className="bg-primary/5 rounded-xl p-3 text-center border border-primary/20">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Adding</p>
              <p className="text-xl font-bold tabular-nums text-primary mt-1">+{Number(qty) || 0}</p>
            </div>
            <div className="bg-success/5 rounded-xl p-3 text-center border border-success/20">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">New Total</p>
              <p className="text-xl font-bold tabular-nums text-success mt-1">{newTotal}</p>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="restock-qty" className="block text-sm font-medium text-foreground">
              Units to Add
            </label>
            <p className="text-xs text-muted-foreground">How many units are being added to the lot?</p>
            <input
              id="restock-qty"
              type="number"
              min={1}
              max={999}
              className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring tabular-nums ${errors.quantity ? 'border-danger' : 'border-input'}`}
              {...register('quantity', {
                required: 'Quantity is required',
                min: { value: 1, message: 'Must add at least 1 unit' },
                max: { value: 999, message: 'Cannot add more than 999 units at once' },
              })}
            />
            {errors.quantity && <p className="text-xs text-danger">{errors.quantity.message}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="restock-notes" className="block text-sm font-medium text-foreground">
              Restock Notes <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <p className="text-xs text-muted-foreground">Reference PO number, supplier, or reason for restock</p>
            <textarea
              id="restock-notes"
              rows={2}
              placeholder="e.g. PO-2026-0712, received from Toyota regional depot"
              className="w-full px-3 py-2.5 border border-input rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring resize-none hover:border-muted-foreground transition-shadow"
              {...register('notes')}
            />
          </div>

          <div className="flex gap-3 pt-1 justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-secondary rounded-xl transition-all duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2.5 bg-success text-white rounded-xl text-sm font-semibold hover:opacity-90 active:scale-95 transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed min-w-[130px] justify-center"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Restocking…
                </>
              ) : (
                <>
                  <RefreshCw size={15} />
                  Confirm Restock
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}