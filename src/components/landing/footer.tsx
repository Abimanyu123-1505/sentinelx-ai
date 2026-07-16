'use client';

import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--sx-border)] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--sx-gradient-red)' }}>
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">SentinelX</span>
              <span className="text-xs text-[var(--sx-cyan)] font-semibold">AI</span>
            </div>
            <p className="text-sm text-[var(--sx-text-muted)] leading-relaxed">
              AI-powered website security monitoring and defacement detection platform.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Documentation', 'API Reference', 'Changelog'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security', 'Compliance'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--sx-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--sx-text-muted)]">
            © {new Date().getFullYear()} SentinelX AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="status-dot status-dot-active" />
            <span className="text-xs text-[var(--sx-green)]">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
