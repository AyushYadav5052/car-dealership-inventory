'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { useAuth } from '@/lib/authContext';
import { LayoutDashboard, Settings2, LogOut, User, ChevronDown, Menu, X,  } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const NAV_ITEMS = [
  { label: 'Inventory', href: '/vehicle-inventory-dashboard', icon: LayoutDashboard },
  { label: 'Admin Panel', href: '/admin-panel', icon: Settings2, adminOnly: true },
];

export default function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router?.push('/sign-up-login-screen');
    setUserMenuOpen(false);
  };

  const visibleNav = NAV_ITEMS?.filter(item => !item?.adminOnly || user?.role === 'admin');

  return (
    <header className="sticky top-0 z-40 w-full bg-card border-b border-border shadow-card">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/vehicle-inventory-dashboard" className="flex items-center gap-2 shrink-0">
          <AppLogo size={36} />
          <span className="font-semibold text-lg text-primary hidden sm:block tracking-tight">
            AutoLot
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {visibleNav?.map(item => {
            const Icon = item?.icon;
            const isActive = pathname === item?.href;
            return (
              <Link
                key={`nav-${item?.href}`}
                href={item?.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon size={16} />
                {item?.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(o => !o)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-all duration-150 text-sm font-medium"
                aria-label="User menu"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                  {user?.name?.split(' ')?.map(n => n?.[0])?.join('')?.slice(0, 2)}
                </div>
                <span className="hidden sm:block text-foreground max-w-[120px] truncate">{user?.name}</span>
                {user?.role === 'admin' && (
                  <span className="hidden sm:block px-1.5 py-0.5 bg-accent/20 text-warning text-xs font-semibold rounded">
                    Admin
                  </span>
                )}
                <ChevronDown size={14} className="text-muted-foreground" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-card border border-border rounded-xl shadow-modal py-1 fade-in">
                  <div className="px-3 py-2 border-b border-border">
                    <p className="text-sm font-semibold text-foreground truncate">{user?.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger/5 transition-colors duration-150"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/sign-up-login-screen"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Sign In
            </Link>
          )}

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card px-6 py-3 flex flex-col gap-1 fade-in">
          {visibleNav?.map(item => {
            const Icon = item?.icon;
            const isActive = pathname === item?.href;
            return (
              <Link
                key={`mobile-nav-${item?.href}`}
                href={item?.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon size={16} />
                {item?.label}
              </Link>
            );
          })}
        </div>
      )}
      {/* Click outside to close user menu */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </header>
  );
}