'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell, CheckCircle, AlertTriangle, ShieldAlert, XCircle,
  Mail, MessageSquare, Send, Filter
} from 'lucide-react';
import { useAlertStore } from '@/stores/alert-store';
import { getSeverityBg, formatRelativeTime } from '@/utils/formatters';
import { useUIStore } from '@/stores/ui-store';

export default function AlertsPage() {
  const { alerts, acknowledgeAlert, resolveAlert, escalateAlert } = useAlertStore();
  const { addToast } = useUIStore();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? alerts : alerts.filter((a) => a.severity === filter);

  const handleAction = (id: string, action: string) => {
    if (action === 'acknowledge') {
      acknowledgeAlert(id);
      addToast({ title: 'Alert Acknowledged', variant: 'default' });
    } else if (action === 'resolve') {
      resolveAlert(id);
      addToast({ title: 'Alert Resolved', variant: 'success' });
    } else if (action === 'escalate') {
      escalateAlert(id);
      addToast({ title: 'Alert Escalated', variant: 'warning' });
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'email': return <Mail className="w-3.5 h-3.5" />;
      case 'slack': return <MessageSquare className="w-3.5 h-3.5" />;
      case 'telegram': return <Send className="w-3.5 h-3.5" />;
      default: return <Bell className="w-3.5 h-3.5" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new': return <AlertTriangle className="w-3.5 h-3.5 text-[var(--sx-red)]" />;
      case 'acknowledged': return <Bell className="w-3.5 h-3.5 text-[var(--sx-yellow)]" />;
      case 'resolved': return <CheckCircle className="w-3.5 h-3.5 text-[var(--sx-green)]" />;
      case 'escalated': return <ShieldAlert className="w-3.5 h-3.5 text-[var(--sx-orange)]" />;
      default: return <Bell className="w-3.5 h-3.5" />;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Alerts & Notifications</h1>
          <p className="text-[var(--sx-text-muted)] text-sm mt-1">
            {alerts.filter((a) => a.status === 'new').length} unread alerts
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-4 h-4 text-[var(--sx-text-muted)]" />
        {['all', 'critical', 'high', 'medium', 'low'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
              filter === f
                ? 'bg-[var(--sx-red)]/20 text-[var(--sx-red)] border border-[var(--sx-red)]/30'
                : 'text-[var(--sx-text-muted)] hover:bg-[var(--sx-bg-tertiary)]'
            }`}>
            {f}
          </button>
        ))}
      </div>

      {/* Alert Cards */}
      <div className="space-y-3">
        {filtered.map((alert, i) => (
          <motion.div key={alert.id}
            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`card-sx p-5 ${alert.status === 'new' && alert.severity === 'critical' ? 'card-glow-red' : ''}`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-lg border ${getSeverityBg(alert.severity)}`}>
                {getStatusIcon(alert.status)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold">{alert.title}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getSeverityBg(alert.severity)}`}>
                    {alert.severity.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-[var(--sx-text-secondary)] mb-2">{alert.description}</p>
                <div className="flex items-center gap-4 text-[10px] text-[var(--sx-text-muted)]">
                  <span>{alert.websiteName}</span>
                  <span className="flex items-center gap-1">{getChannelIcon(alert.channel)} {alert.channel}</span>
                  <span>{formatRelativeTime(alert.createdAt)}</span>
                  <span className="capitalize">{alert.status}</span>
                </div>
              </div>
              {alert.status === 'new' && (
                <div className="flex items-center gap-1">
                  <button onClick={() => handleAction(alert.id, 'acknowledge')}
                    className="px-3 py-1.5 rounded-lg text-[10px] font-medium bg-[var(--sx-bg-tertiary)] hover:bg-[var(--sx-bg-card-hover)] transition-colors">
                    Acknowledge
                  </button>
                  <button onClick={() => handleAction(alert.id, 'resolve')}
                    className="px-3 py-1.5 rounded-lg text-[10px] font-medium text-[var(--sx-green)] bg-[var(--sx-green)]/10 hover:bg-[var(--sx-green)]/20 transition-colors">
                    Resolve
                  </button>
                  <button onClick={() => handleAction(alert.id, 'escalate')}
                    className="px-3 py-1.5 rounded-lg text-[10px] font-medium text-[var(--sx-orange)] bg-[var(--sx-orange)]/10 hover:bg-[var(--sx-orange)]/20 transition-colors">
                    Escalate
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
