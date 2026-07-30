'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useInventory } from '@/lib/inventoryContext';
import { Vehicle, VEHICLE_CATEGORIES, VEHICLE_MAKES } from '@/lib/mockData';
import { X, Loader2, Car } from 'lucide-react';
import { toast } from 'sonner';

interface AddEditVehicleModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: Vehicle | null;
}

interface VehicleFormValues {
  make: string;
  model: string;
  year: number;
  category: string;
  color: string;
  colorHex: string;
  price: number;
  quantity: number;
  vin: string;
  mileage: number;
}

export default function AddEditVehicleModal({ isOpen, onClose, vehicle }: AddEditVehicleModalProps) {
  const { addVehicle, updateVehicle } = useInventory();
  const isEdit = !!vehicle;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VehicleFormValues>({
    defaultValues: {
      make: '',
      model: '',
      year: 2024,
      category: 'Sedan',
      color: '',
      colorHex: '#1e3a5f',
      price: 0,
      quantity: 1,
      vin: '',
      mileage: 0,
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (vehicle) {
        reset({
          make: vehicle.make,
          model: vehicle.model,
          year: vehicle.year,
          category: vehicle.category,
          color: vehicle.color,
          colorHex: vehicle.colorHex,
          price: vehicle.price,
          quantity: vehicle.quantity,
          vin: vehicle.vin,
          mileage: vehicle.mileage,
        });
      } else {
        reset({
          make: '',
          model: '',
          year: 2024,
          category: 'Sedan',
          color: '',
          colorHex: '#1e3a5f',
          price: 0,
          quantity: 1,
          vin: '',
          mileage: 0,
        });
      }
    }
  }, [isOpen, vehicle, reset]);

  const onSubmit = async (data: VehicleFormValues) => {
    await new Promise(r => setTimeout(r, 500));
    if (isEdit && vehicle) {
      // Backend integration point: PUT /api/vehicles/:id
      updateVehicle(vehicle.id, {
        ...data,
        year: Number(data.year),
        price: Number(data.price),
        quantity: Number(data.quantity),
        mileage: Number(data.mileage),
        category: data.category as Vehicle['category'],
      });
      toast.success(`${data.year} ${data.make} ${data.model} updated successfully.`);
    } else {
      // Backend integration point: POST /api/vehicles
      addVehicle({
        ...data,
        year: Number(data.year),
        price: Number(data.price),
        quantity: Number(data.quantity),
        mileage: Number(data.mileage),
        category: data.category as Vehicle['category'],
      });
      toast.success(`${data.year} ${data.make} ${data.model} added to inventory.`);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm fade-in"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Car size={18} className="text-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">
                {isEdit ? 'Edit Vehicle' : 'Add New Vehicle'}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isEdit ? `Updating ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}` : 'Add a new vehicle to the inventory'}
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

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-6" noValidate>
          {/* Vehicle Identity */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">1</span>
              Vehicle Identity
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="v-make" className="block text-sm font-medium text-foreground">Make</label>
                <select
                  id="v-make"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring ${errors.make ? 'border-danger' : 'border-input'}`}
                  {...register('make', { required: 'Make is required' })}
                >
                  <option value="">Select make…</option>
                  {VEHICLE_MAKES.map(m => (
                    <option key={`opt-make-${m}`} value={m}>{m}</option>
                  ))}
                </select>
                {errors.make && <p className="text-xs text-danger">{errors.make.message}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="v-model" className="block text-sm font-medium text-foreground">Model</label>
                <input
                  id="v-model"
                  type="text"
                  placeholder="e.g. Camry, F-150, Model Y"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring ${errors.model ? 'border-danger' : 'border-input'}`}
                  {...register('model', { required: 'Model is required', minLength: { value: 1, message: 'Model is required' } })}
                />
                {errors.model && <p className="text-xs text-danger">{errors.model.message}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="v-year" className="block text-sm font-medium text-foreground">Year</label>
                <input
                  id="v-year"
                  type="number"
                  min={1990}
                  max={2027}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring ${errors.year ? 'border-danger' : 'border-input'}`}
                  {...register('year', {
                    required: 'Year is required',
                    min: { value: 1990, message: 'Year must be 1990 or later' },
                    max: { value: 2027, message: 'Year cannot exceed 2027' },
                  })}
                />
                {errors.year && <p className="text-xs text-danger">{errors.year.message}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="v-category" className="block text-sm font-medium text-foreground">Category</label>
                <select
                  id="v-category"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring ${errors.category ? 'border-danger' : 'border-input'}`}
                  {...register('category', { required: 'Category is required' })}
                >
                  {VEHICLE_CATEGORIES.map(cat => (
                    <option key={`opt-cat-${cat}`} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <p className="text-xs text-danger">{errors.category.message}</p>}
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Color & VIN */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">2</span>
              Appearance & Identification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="v-color" className="block text-sm font-medium text-foreground">Color Name</label>
                <p className="text-xs text-muted-foreground">The marketing color name (e.g. "Midnight Black")</p>
                <input
                  id="v-color"
                  type="text"
                  placeholder="e.g. Midnight Black"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring ${errors.color ? 'border-danger' : 'border-input'}`}
                  {...register('color', { required: 'Color name is required' })}
                />
                {errors.color && <p className="text-xs text-danger">{errors.color.message}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="v-colorhex" className="block text-sm font-medium text-foreground">Color Swatch</label>
                <p className="text-xs text-muted-foreground">Pick the closest hex color for the swatch</p>
                <input
                  id="v-colorhex"
                  type="color"
                  className="w-full h-10 px-1 py-1 border border-input rounded-xl bg-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
                  {...register('colorHex')}
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="v-vin" className="block text-sm font-medium text-foreground">VIN</label>
                <p className="text-xs text-muted-foreground">17-character Vehicle Identification Number</p>
                <input
                  id="v-vin"
                  type="text"
                  placeholder="e.g. 1HGCM82633A004352"
                  maxLength={17}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card font-mono focus:outline-none focus:ring-2 focus:ring-ring ${errors.vin ? 'border-danger' : 'border-input'}`}
                  {...register('vin', {
                    required: 'VIN is required',
                    minLength: { value: 11, message: 'VIN must be at least 11 characters' },
                    maxLength: { value: 17, message: 'VIN cannot exceed 17 characters' },
                  })}
                />
                {errors.vin && <p className="text-xs text-danger">{errors.vin.message}</p>}
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Pricing & Stock */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">3</span>
              Pricing & Stock
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label htmlFor="v-price" className="block text-sm font-medium text-foreground">Retail Price (USD)</label>
                <input
                  id="v-price"
                  type="number"
                  min={0}
                  step={100}
                  placeholder="0"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring tabular-nums ${errors.price ? 'border-danger' : 'border-input'}`}
                  {...register('price', {
                    required: 'Price is required',
                    min: { value: 1, message: 'Price must be greater than 0' },
                  })}
                />
                {errors.price && <p className="text-xs text-danger">{errors.price.message}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="v-qty" className="block text-sm font-medium text-foreground">Quantity in Stock</label>
                <input
                  id="v-qty"
                  type="number"
                  min={0}
                  placeholder="0"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring tabular-nums ${errors.quantity ? 'border-danger' : 'border-input'}`}
                  {...register('quantity', {
                    required: 'Quantity is required',
                    min: { value: 0, message: 'Quantity cannot be negative' },
                  })}
                />
                {errors.quantity && <p className="text-xs text-danger">{errors.quantity.message}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="v-mileage" className="block text-sm font-medium text-foreground">Mileage</label>
                <p className="text-xs text-muted-foreground">0 for new vehicles</p>
                <input
                  id="v-mileage"
                  type="number"
                  min={0}
                  placeholder="0"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring tabular-nums ${errors.mileage ? 'border-danger' : 'border-input'}`}
                  {...register('mileage', {
                    min: { value: 0, message: 'Mileage cannot be negative' },
                  })}
                />
                {errors.mileage && <p className="text-xs text-danger">{errors.mileage.message}</p>}
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex gap-3 pt-2 border-t border-border justify-end">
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
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 active:scale-95 transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed min-w-[140px] justify-center"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  {isEdit ? 'Saving…' : 'Adding…'}
                </>
              ) : (
                isEdit ? 'Save Changes' : 'Add to Inventory'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}