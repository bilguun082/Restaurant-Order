"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  UtensilsCrossed, 
  LayoutDashboard, 
  BookOpen, 
  Receipt, 
  Code2, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { useBackendHealth } from "@/hooks/useBackendHealth";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { isOnline } = useBackendHealth(10000);

  const navItems: NavItem[] = [
    { label: "Table Dashboard", href: "/", icon: LayoutDashboard },
    { label: "Menu Management", href: "/menu", icon: BookOpen },
    { label: "Order History", href: "/orders", icon: Receipt },
    { label: "API & GraphQL", href: "/api-explorer", icon: Code2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                Tavola<span className="text-amber-600">POS</span>
              </span>
              <span className="text-xs text-slate-500 block">Restaurant Ordering System</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-amber-50 text-amber-700 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-amber-600" : "text-slate-400"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* System Health Status Indicator */}
          <div className="flex items-center gap-2 text-xs">
            {isOnline === null ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 font-medium">
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-pulse" />
                Connecting...
              </span>
            ) : isOnline ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                API & DB Online
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-medium border border-rose-200/60">
                <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                API Offline (:4000)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex border-t border-slate-100 px-2 py-1.5 bg-slate-50 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 min-w-[90px] flex flex-col items-center justify-center py-1.5 px-2 rounded-md text-xs font-medium ${
                isActive ? "text-amber-700 bg-amber-100/60 font-semibold" : "text-slate-600"
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
};

export default Navbar;
