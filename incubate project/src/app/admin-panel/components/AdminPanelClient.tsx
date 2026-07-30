'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/authContext';
import { useInventory } from '@/lib/inventoryContext';
import AdminStatsRow from './AdminStatsRow';
import AdminVehicleTable from './AdminVehicleTable';
import AdminChartsSection from './AdminChartsSection';
import AddEditVehicleModal from './AddEditVehicleModal';
import RestockModal from './RestockModal';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { Vehicle } from '@/lib/mockData';
import { Plus, Shield } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

export default function AdminPanelClient() {
  const { user } = useAuth();
  const { deleteVehicle } = useInventory();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editVehicle, setEditVehicle] = useState<Vehicle | null>(null);
  const [restockVehicle, setRestockVehicle] = useState<Vehicle | null>(null);
  const [deleteVehicleTarget, setDeleteVehicleTarget] = useState<Vehicle | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<'vehicles' | 'charts' | 'users'>('vehicles');

  const isAdmin = user?.role === 'admin';

  const handleDeleteConfirm = async () => {
    if (!deleteVehicleTarget) return;
    setIsDeleting(true);
    await new Promise(r => setTimeout(r, 500));
    // Backend integration point: DELETE /api/vehicles/:id
    deleteVehicle(deleteVehicleTarget.id);
    toast.success(`${deleteVehicleTarget.year} ${deleteVehicleTarget.make} ${deleteVehicleTarget.model} removed from inventory.`);
    setDeleteVehicleTarget(null);
    setIsDeleting(false);
  };

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="p-5 bg-danger/10 rounded-2xl mb-5">
          <Shield size={40} className="text-danger" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Admin Access Required</h2>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm">
          This panel is restricted to administrators. Your current account does not have the required permissions.
        </p>
        <Link
          href="/vehicle-inventory-dashboard"
          className="mt-6 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Back to Inventory
        </Link>
      </div>
    );
  }

  const TABS = [
    { id: 'vehicles' as const, label: 'Vehicle Inventory' },
    { id: 'charts' as const, label: 'Analytics' },
    { id: 'users' as const, label: 'Team Members' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <span className="px-2 py-0.5 bg-accent/20 text-warning text-xs font-bold rounded-full">Admin</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage vehicle inventory, track analytics, and oversee team access
          </p>
        </div>
        <button
          onClick={() => setAddModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 active:scale-95 transition-all duration-150 shadow-card"
        >
          <Plus size={16} />
          Add Vehicle
        </button>
      </div>

      <AdminStatsRow />

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-1">
          {TABS.map(tab => (
            <button
              key={`admin-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-150 ${
                activeTab === tab.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'vehicles' && (
        <AdminVehicleTable
          onEdit={setEditVehicle}
          onRestock={setRestockVehicle}
          onDelete={setDeleteVehicleTarget}
        />
      )}
      {activeTab === 'charts' && <AdminChartsSection />}
      {activeTab === 'users' && <AdminUsersTab />}

      {/* Modals */}
      <AddEditVehicleModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        vehicle={null}
      />
      <AddEditVehicleModal
        isOpen={!!editVehicle}
        onClose={() => setEditVehicle(null)}
        vehicle={editVehicle}
      />
      <RestockModal
        isOpen={!!restockVehicle}
        onClose={() => setRestockVehicle(null)}
        vehicle={restockVehicle}
      />
      <ConfirmModal
        isOpen={!!deleteVehicleTarget}
        onClose={() => setDeleteVehicleTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Vehicle Listing"
        description={deleteVehicleTarget
          ? `Permanently remove the ${deleteVehicleTarget.year} ${deleteVehicleTarget.make} ${deleteVehicleTarget.model} from the inventory. This cannot be undone.`
          : ''}
        confirmLabel="Delete Vehicle"
        isDestructive
        isLoading={isDeleting}
      />
    </div>
  );
}

function AdminUsersTab() {
  const { MOCK_USERS } = require('@/lib/mockData');
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">Team Members</h3>
        <p className="text-sm text-muted-foreground mt-0.5">{MOCK_USERS.length} registered accounts</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/40 border-b border-border">
              {['Name', 'Email', 'Role', 'Joined', 'Last Active'].map(col => (
                <th key={`user-col-${col}`} className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MOCK_USERS.map((u: any) => (
              <tr key={u.id} className="hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                      {u.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                    </div>
                    <span className="font-medium text-foreground">{u.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs">{u.email}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${u.role === 'admin' ? 'bg-accent/20 text-warning' : 'bg-primary/10 text-primary'}`}>
                    {u.role === 'admin' ? 'Admin' : 'Sales Rep'}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-muted-foreground text-xs">{u.joinedDate}</td>
                <td className="px-5 py-3.5 text-muted-foreground text-xs">{u.lastLogin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}