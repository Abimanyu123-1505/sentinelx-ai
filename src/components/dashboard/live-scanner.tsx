'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle, Globe } from 'lucide-react';
import { SCAN_STAGES } from '@/utils/constants';

export default function LiveScanner() {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % SCAN_STAGES.length);
      setProgress((prev) => {
        const next = prev + (100 / SCAN_STAGES.length);
        return next > 100 ? 0 : next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="card-sx p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Live Scanner</h3>
        <div className="flex items-center gap-1.5">
          <Loader2 className="w-3.5 h-3.5 text-[var(--sx-cyan)] animate-spin" />
          <span className="text-[10px] text-[var(--sx-cyan)] font-medium">Active</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 rounded-full bg-[var(--sx-bg-tertiary)] mb-4 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'var(--sx-gradient-cyan)' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Current stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-center gap-2 mb-4"
        >
          <Globe className="w-4 h-4 text-[var(--sx-cyan)]" />
          <span className="text-xs text-[var(--sx-text-secondary)]">
            {SCAN_STAGES[currentStage]}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Scan log */}
      <div className="space-y-2 max-h-32 overflow-y-auto">
        {SCAN_STAGES.slice(0, currentStage + 1).reverse().map((stage, i) => (
          <div key={stage} className="flex items-center gap-2">
            {i === 0 ? (
              <Loader2 className="w-3 h-3 text-[var(--sx-cyan)] animate-spin flex-shrink-0" />
            ) : (
              <CheckCircle className="w-3 h-3 text-[var(--sx-green)] flex-shrink-0" />
            )}
            <span className={`text-[10px] ${i === 0 ? 'text-[var(--sx-text-primary)]' : 'text-[var(--sx-text-muted)]'}`}>
              {stage}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
