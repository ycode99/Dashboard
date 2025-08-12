import React, { useState } from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import {
  Users,
  BarChart3,
  Menu,
  X,
  Home,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Customer Management', href: '/customers', icon: Users },
  { name: 'Customer Stats', href: '/stats', icon: BarChart3 },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const SidebarContent = ({ mobile = false }) => (
    <div className="flex flex-col h-full relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-gradient opacity-5"></div>

      {/* Logo/Header */}
      <div className="relative flex items-center justify-between px-6 py-6 border-b border-border/50">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow animate-pulse-glow">
            <Sparkles className="w-5 h-5 animate-float" />
          </div>
          <div className="ml-3">
            <h1 className="text-xl font-bold  bg-clip-text ">
              Customer CRM
            </h1>
            <p className="text-xs text-muted-foreground">Premium Dashboard</p>
          </div>
        </div>
        {mobile && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(false)}
            className="hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="relative flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={() => mobile && setSidebarOpen(false)}
              className={cn(
                'group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 relative overflow-hidden hover-lift',
                isActive
                  ? 'bg-gradient-primary text-white shadow-glow'
                  : 'text-muted-foreground hover:bg-dashboard-sidebar-hover hover:text-foreground hover:shadow-medium'
              )}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
              )}
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110',
                  isActive ? 'text-white' : 'text-muted-foreground group-hover:text-foreground'
                )}
              />
              <span className="relative font-semibold">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      {/* <div className="relative px-6 py-4 border-t border-border/50">
        <div className="p-3 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <p className="text-xs font-medium text-primary">
            ✨ Premium Features Active
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time analytics & insights
          </p>
        </div>
      </div> */}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-dashboard-bg via-background to-secondary/20">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50 w-72 bg-gradient-card shadow-2xl border-r border-border/50 animate-slide-in-right">
            <SidebarContent mobile />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col">
        <div className="flex flex-col flex-grow bg-gradient-card shadow-large border-r border-border/50">
          <SidebarContent />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72 flex flex-col flex-1">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-gradient-card/80 backdrop-blur-md border-b border-border/50 px-4 py-4 sm:px-6 lg:px-8 shadow-soft">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden hover:bg-primary/10 hover:text-primary"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="ml-2 lg:ml-0">
                <h1 className="text-xl font-bold bg-clip-text">
                  Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">Welcome back to your CRM</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-success/10 to-info/10 rounded-full border border-success/20">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                <span className="text-xs font-medium text-success">System Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}