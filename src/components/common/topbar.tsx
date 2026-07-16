'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, User, LogOut, Settings, Moon } from 'lucide-react';
import { useAlertStore } from '@/stores/alert-store';
import { useAuthStore } from '@/stores/auth-store';
import { useRouter } from 'next/navigation';

export default function Topbar() {
  const { unreadCount } = useAlertStore();
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [searchFocused, setSearchFocused] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header
      className="fixed top-0 right-0 z-30 glass-strong flex items-center justify-between px-6"
      style={{
        height: 'var(--sx-topbar-height)',
        left: 'var(--sx-sidebar-width)',
        borderBottom: '1px solid var(--sx-border)',
      }}
    >
      {/* Search */}
      <motion.div
        className="relative flex items-center"
        animate={{ width: searchFocused ? 400 : 300 }}
        transition={{ duration: 0.2 }}
      >
        <Search className="absolute left-3 w-4 h-4 text-[var(--sx-text-muted)]" />
        <input
          type="text"
          placeholder="Search websites, threats, reports..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full pl-10 pr-4 py-2 text-sm rounded-lg
            bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
            text-[var(--sx-text-primary)] placeholder-[var(--sx-text-muted)]
            focus:outline-none focus:border-[var(--sx-cyan)] focus:ring-1 focus:ring-[var(--sx-cyan-glow)]
            transition-all"
        />
      </motion.div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Live Status */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]">
          <span className="status-dot status-dot-active" />
          <span className="text-xs text-[var(--sx-green)] font-medium">Live Monitoring</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative p-2 rounded-lg text-[var(--sx-text-secondary)]
              hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)] transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center
                  text-[10px] font-bold text-white"
                style={{ background: 'var(--sx-red)' }}
              >
                {unreadCount}
              </motion.span>
            )}
          </button>

          {notifOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-12 w-80 rounded-xl glass-strong overflow-hidden shadow-2xl"
            >
              <div className="p-4 border-b border-[var(--sx-border)]">
                <h3 className="text-sm font-semibold">Notifications</h3>
                <p className="text-xs text-[var(--sx-text-muted)]">{unreadCount} unread</p>
              </div>
              <div className="max-h-64 overflow-y-auto p-2 space-y-1">
                <div className="p-3 rounded-lg bg-[var(--sx-red)]/5 border border-[var(--sx-red)]/20">
                  <p className="text-xs font-medium text-[var(--sx-red)]">🚨 Critical Alert</p>
                  <p className="text-xs text-[var(--sx-text-secondary)] mt-1">Website defacement detected on nexuscorp.com</p>
                  <p className="text-[10px] text-[var(--sx-text-muted)] mt-1">5 min ago</p>
                </div>
                <div className="p-3 rounded-lg hover:bg-[var(--sx-bg-tertiary)] transition-colors">
                  <p className="text-xs font-medium">SQL Injection Found</p>
                  <p className="text-xs text-[var(--sx-text-secondary)] mt-1">Critical vulnerability on nexuscorp.com login</p>
                  <p className="text-[10px] text-[var(--sx-text-muted)] mt-1">10 min ago</p>
                </div>
                <div className="p-3 rounded-lg hover:bg-[var(--sx-bg-tertiary)] transition-colors">
                  <p className="text-xs font-medium text-[var(--sx-orange)]">SSL Expired</p>
                  <p className="text-xs text-[var(--sx-text-secondary)] mt-1">eduportal.org SSL certificate has expired</p>
                  <p className="text-[10px] text-[var(--sx-text-muted)] mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="p-3 border-t border-[var(--sx-border)]">
                <button
                  onClick={() => { setNotifOpen(false); router.push('/alerts'); }}
                  className="w-full text-center text-xs text-[var(--sx-cyan)] hover:underline"
                >
                  View all alerts
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 p-1.5 rounded-lg
              hover:bg-[var(--sx-bg-tertiary)] transition-colors"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
              style={{ background: 'var(--sx-gradient-purple)' }}>
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
          </button>

          {profileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-12 w-56 rounded-xl glass-strong overflow-hidden shadow-2xl"
            >
              <div className="p-4 border-b border-[var(--sx-border)]">
                <p className="text-sm font-semibold">{user?.name || 'Security Admin'}</p>
                <p className="text-xs text-[var(--sx-text-muted)]">{user?.email || 'admin@sentinelx.ai'}</p>
              </div>
              <div className="p-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[var(--sx-text-secondary)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)] transition-colors">
                  <User className="w-4 h-4" /> Profile
                </button>
                <button
                  onClick={() => { setProfileOpen(false); router.push('/settings'); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[var(--sx-text-secondary)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)] transition-colors"
                >
                  <Settings className="w-4 h-4" /> Settings
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[var(--sx-text-secondary)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)] transition-colors">
                  <Moon className="w-4 h-4" /> Dark Mode
                </button>
                <div className="my-1 border-t border-[var(--sx-border)]" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[var(--sx-red)] hover:bg-[var(--sx-red)]/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}
