'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { mockRiskScore } from '@/lib/mock-data';

export default function RiskGauge() {
  const [animatedScore, setAnimatedScore] = useState(0);
  const score = mockRiskScore.overall;

  useEffect(() => {
    const duration = 2000;
    const steps = 80;
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [score]);

  const getColor = (s: number) => {
    if (s >= 90) return '#ff2d55';
    if (s >= 70) return '#ff6b35';
    if (s >= 40) return '#ffcc02';
    return '#34c759';
  };

  const color = getColor(animatedScore);
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="card-sx p-6 flex flex-col items-center"
    >
      <div className="flex items-center justify-between w-full mb-4">
        <h3 className="text-sm font-semibold">Overall Risk Score</h3>
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full"
          style={{ background: `${color}20`, color: color }}
        >
          {mockRiskScore.level.toUpperCase()}
        </span>
      </div>

      {/* Gauge */}
      <div className="relative w-48 h-48">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100" cy="100" r="80"
            fill="none"
            stroke="var(--sx-border)"
            strokeWidth="12"
          />
          {/* Progress circle */}
          <circle
            cx="100" cy="100" r="80"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 0.5s ease',
              filter: `drop-shadow(0 0 8px ${color}60)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold" style={{ color }}>{animatedScore}</span>
          <span className="text-xs text-[var(--sx-text-muted)]">/ 100</span>
        </div>
      </div>

      {/* AI Explanation */}
      <p className="text-xs text-[var(--sx-text-secondary)] text-center mt-4 leading-relaxed">
        {mockRiskScore.aiExplanation.slice(0, 120)}...
      </p>
    </motion.div>
  );
}
