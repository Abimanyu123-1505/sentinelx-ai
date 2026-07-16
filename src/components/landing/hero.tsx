'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Play, ChevronDown } from 'lucide-react';

const words = ['Monitor', 'Detect', 'Protect'];

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWord];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < word.length) {
          setDisplayText(word.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(word.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentWord((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentWord]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Radial glow behind hero */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, var(--sx-red) 0%, transparent 70%)' }} />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--sx-gradient-red)' }}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold gradient-text">SentinelX</span>
            <span className="text-xs text-[var(--sx-cyan)] font-semibold">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[var(--sx-text-secondary)] hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-[var(--sx-text-secondary)] hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-[var(--sx-text-secondary)] hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-[var(--sx-text-secondary)] hover:text-white transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link href="/signup" className="btn-sx-primary text-sm flex items-center gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Badge */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mb-8 px-4 py-2 rounded-full border border-[var(--sx-border)] bg-[var(--sx-bg-card)] flex items-center gap-2 z-10"
      >
        <span className="status-dot status-dot-active" />
        <span className="text-xs text-[var(--sx-text-secondary)]">AI-Powered Security Platform</span>
        <span className="text-xs text-[var(--sx-cyan)] font-semibold">v2.0</span>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-center z-10"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4">
          <span className="gradient-text">{displayText}</span>
          <span className="typing-cursor" />
        </h1>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white/90 mt-2">
          Your Digital Assets
        </h2>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-6 text-lg md:text-xl text-[var(--sx-text-secondary)] text-center max-w-2xl z-10"
      >
        AI-powered website security that continuously monitors, detects defacement,
        identifies vulnerabilities, and provides intelligent remediation — all from one dashboard.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4 z-10"
      >
        <Link
          href="/signup"
          className="btn-sx-primary text-base px-8 py-3.5 flex items-center gap-2 rounded-xl"
        >
          Start Free <ArrowRight className="w-5 h-5" />
        </Link>
        <button className="btn-sx-secondary text-base px-8 py-3.5 flex items-center gap-2 rounded-xl">
          <Play className="w-5 h-5" /> Watch Demo
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="mt-16 grid grid-cols-3 gap-8 md:gap-16 z-10"
      >
        {[
          { value: '10K+', label: 'Websites Protected' },
          { value: '99.9%', label: 'Uptime Monitoring' },
          { value: '<30s', label: 'Threat Detection' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
            <p className="text-xs md:text-sm text-[var(--sx-text-muted)] mt-1">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-[var(--sx-text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
