'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Globe, ShieldAlert, FileText, Settings,
  ChevronLeft, ChevronRight, Shield, Zap
} from 'lucide-react';
import { useUIStore } from '@/stores/ui-store';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Websites', href: '/websites', icon: Globe },
  { label: 'Threats', href: '/alerts', icon: ShieldAlert },
  { label: 'Reports', href: '/reports', icon: FileText },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed left-0 top-0 h-screen z-40 hidden md:flex flex-col glass-strong"
        style={{ borderRight: '1px solid var(--sx-border)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-[var(--sx-border)]">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg"
            style={{ background: 'var(--sx-gradient-red)' }}>
            <Shield className="w-5 h-5 text-white" />
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <span className="text-lg font-bold gradient-text">SentinelX</span>
                <span className="text-xs text-[var(--sx-cyan)] ml-1 font-medium">AI</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative
                  ${isActive
                    ? 'bg-[var(--sx-red)]/10 text-[var(--sx-red)]'
                    : 'text-[var(--sx-text-secondary)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)]'
                  }
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full"
                    style={{ background: 'var(--sx-red)' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-[var(--sx-red)]' : ''}`} />
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-[var(--sx-border)]">
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-3 p-3 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-[var(--sx-cyan)]" />
                  <span className="text-xs font-semibold text-[var(--sx-cyan)]">AI Engine Active</span>
                </div>
                <p className="text-[10px] text-[var(--sx-text-muted)]">
                  Monitoring 6 websites continuously
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center p-2 rounded-lg
              text-[var(--sx-text-secondary)] hover:bg-[var(--sx-bg-tertiary)]
              hover:text-[var(--sx-text-primary)] transition-colors"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
