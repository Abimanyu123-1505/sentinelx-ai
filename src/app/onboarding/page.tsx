'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Globe, Brain, Rocket, ArrowRight, ArrowLeft } from 'lucide-react';

const screens = [
  {
    icon: Globe,
    title: 'Protect all your websites from one dashboard',
    description: 'Add unlimited websites and monitor them all in real-time from a single, unified security command center.',
    color: 'var(--sx-cyan)',
    visual: 'network',
  },
  {
    icon: Brain,
    title: 'AI continuously watches for attacks',
    description: 'Our AI engine analyzes visual changes, behavioral anomalies, and threat patterns 24/7 — alerting you instantly.',
    color: 'var(--sx-red)',
    visual: 'detection',
  },
  {
    icon: Rocket,
    title: 'Fix vulnerabilities before attackers exploit them',
    description: 'Get AI-powered remediation guidance, automated reports, and one-click fixes for identified vulnerabilities.',
    color: 'var(--sx-green)',
    visual: 'fix',
  },
];

export default function OnboardingPage() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const router = useRouter();
  const screen = screens[currentScreen];
  const Icon = screen.icon;

  const next = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    } else {
      router.push('/dashboard');
    }
  };

  const prev = () => {
    if (currentScreen > 0) setCurrentScreen(currentScreen - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6"
      style={{ background: 'var(--sx-bg-primary)' }}>
      <div className="cyber-grid" />

      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-12">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--sx-gradient-red)' }}>
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">SentinelX AI</span>
        </div>

        {/* Screen Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            {/* Animated Visual */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              {/* Glowing background */}
              <div className="absolute inset-0 rounded-full opacity-20"
                style={{ background: `radial-gradient(circle, ${screen.color} 0%, transparent 70%)` }} />

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-24 h-24 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${screen.color}15`,
                    border: `2px solid ${screen.color}40`,
                    boxShadow: `0 0 40px ${screen.color}20`,
                  }}
                >
                  <Icon className="w-12 h-12" style={{ color: screen.color }} />
                </motion.div>
              </div>

              {/* Orbiting dots */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ background: screen.color, opacity: 0.6 }}
                  animate={{
                    x: [0, Math.cos((i / 6) * Math.PI * 2 + Date.now() / 1000) * 100],
                    y: [0, Math.sin((i / 6) * Math.PI * 2 + Date.now() / 1000) * 100],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: 'linear',
                  }}
                  initial={{
                    left: '50%',
                    top: '50%',
                  }}
                />
              ))}
            </div>

            <h2 className="text-2xl font-bold mb-4">{screen.title}</h2>
            <p className="text-[var(--sx-text-secondary)] leading-relaxed max-w-md mx-auto">
              {screen.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Step Indicators */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {screens.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentScreen(i)}
              className="transition-all duration-300"
            >
              <div
                className={`rounded-full transition-all duration-300 ${
                  i === currentScreen ? 'w-8 h-2' : 'w-2 h-2'
                }`}
                style={{
                  background: i === currentScreen ? screen.color : 'var(--sx-border)',
                }}
              />
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10">
          <button
            onClick={prev}
            disabled={currentScreen === 0}
            className="flex items-center gap-2 text-sm text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)]
              transition-colors disabled:opacity-0 disabled:pointer-events-none"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            onClick={next}
            className="btn-sx-primary px-8 py-3 rounded-xl text-sm font-semibold flex items-center gap-2"
          >
            {currentScreen === screens.length - 1 ? (
              <>Start Monitoring <Rocket className="w-4 h-4" /></>
            ) : (
              <>Next <ArrowRight className="w-4 h-4" /></>
            )}
          </button>
        </div>

        {/* Skip */}
        <div className="text-center mt-6">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-xs text-[var(--sx-text-muted)] hover:text-[var(--sx-text-secondary)] transition-colors"
          >
            Skip onboarding
          </button>
        </div>
      </div>
    </div>
  );
}
