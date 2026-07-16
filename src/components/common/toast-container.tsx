'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';
import { useUIStore, Toast } from '@/stores/ui-store';

const iconMap = {
  default: Info,
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
};

const colorMap = {
  default: 'border-[var(--sx-cyan)]/30 bg-[var(--sx-cyan)]/5',
  success: 'border-[var(--sx-green)]/30 bg-[var(--sx-green)]/5',
  error: 'border-[var(--sx-red)]/30 bg-[var(--sx-red)]/5',
  warning: 'border-[var(--sx-orange)]/30 bg-[var(--sx-orange)]/5',
};

const iconColorMap = {
  default: 'text-[var(--sx-cyan)]',
  success: 'text-[var(--sx-green)]',
  error: 'text-[var(--sx-red)]',
  warning: 'text-[var(--sx-orange)]',
};

export default function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast: Toast) => {
        const Icon = iconMap[toast.variant];
        return (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`flex items-start gap-3 p-4 rounded-lg border glass-strong min-w-[320px] max-w-[420px] ${colorMap[toast.variant]}`}
          >
            <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColorMap[toast.variant]}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--sx-text-primary)]">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[var(--sx-text-secondary)] mt-1">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}
