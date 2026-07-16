// ==========================================
// SentinelX AI — Alert Store
// ==========================================

import { create } from 'zustand';
import { Alert } from '@/types';
import { mockAlerts } from '@/lib/mock-data';

interface AlertState {
  alerts: Alert[];
  unreadCount: number;
  addAlert: (alert: Alert) => void;
  acknowledgeAlert: (id: string) => void;
  resolveAlert: (id: string) => void;
  escalateAlert: (id: string) => void;
  getAlertsByWebsite: (websiteId: string) => Alert[];
  getAlertsBySeverity: (severity: string) => Alert[];
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: mockAlerts,
  unreadCount: mockAlerts.filter((a) => a.status === 'new').length,

  addAlert: (alert) => {
    set((state) => ({
      alerts: [alert, ...state.alerts],
      unreadCount: state.unreadCount + 1,
    }));
  },

  acknowledgeAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, status: 'acknowledged' as const } : a
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));
  },

  resolveAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, status: 'resolved' as const, resolvedAt: new Date().toISOString() } : a
      ),
    }));
  },

  escalateAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, status: 'escalated' as const } : a
      ),
    }));
  },

  getAlertsByWebsite: (websiteId) => {
    return get().alerts.filter((a) => a.websiteId === websiteId);
  },

  getAlertsBySeverity: (severity) => {
    return get().alerts.filter((a) => a.severity === severity);
  },
}));
