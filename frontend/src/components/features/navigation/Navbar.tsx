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
  AlertCircle,
} from "lucide-react";
import { useBackendHealth } from "@/hooks/useBackendHealth";
import { useLanguage } from "@/hooks/useLanguage";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { isOnline } = useBackendHealth(10000);
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { label: t.nav.tableDashboard, href: "/", icon: LayoutDashboard },
    { label: t.nav.menuManagement, href: "/menu", icon: BookOpen },
    { label: t.nav.orderHistory, href: "/orders", icon: Receipt },
    { label: t.nav.apiExplorer, href: "/api-explorer", icon: Code2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-subtle transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-500/25 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-ink block leading-tight">
                Tavola<span className="text-brand-600">POS</span>
              </span>
              <span className="text-xs text-ink-muted block">{t.nav.appSubtitle}</span>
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
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-brand-50 text-brand-700 font-semibold"
                      : "text-ink-muted hover:text-ink hover:bg-surface-muted"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-brand-600" : "text-ink-muted"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher, Palette Switcher & Health Status */}
          <div className="flex items-center gap-2 text-xs">
            <LanguageSwitcher />
            <ThemeSwitcher />

            {isOnline === null ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-surface-muted text-ink-muted font-medium">
                <span className="w-2 h-2 rounded-full bg-ink-muted animate-pulse" />
                <span className="hidden lg:inline">{t.nav.connecting}</span>
              </span>
            ) : isOnline ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 font-medium border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">{t.nav.apiOnline}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-rose-500/10 text-rose-600 font-medium border border-rose-500/20">
                <AlertCircle className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">{t.nav.apiOffline}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex border-t border-subtle px-2 py-1.5 bg-surface-muted overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 min-w-[90px] flex flex-col items-center justify-center py-1.5 px-2 rounded-lg text-xs font-medium ${
                isActive ? "text-brand-700 bg-brand-50 font-semibold" : "text-ink-muted"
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
