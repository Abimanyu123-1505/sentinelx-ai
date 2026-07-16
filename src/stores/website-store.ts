// ==========================================
// SentinelX AI — Website Store
// ==========================================

import { create } from 'zustand';
import { Website, Scan } from '@/types';
import { mockWebsites, mockScans } from '@/lib/mock-data';

interface WebsiteState {
  websites: Website[];
  activeWebsite: Website | null;
  scans: Scan[];
  isScanning: boolean;
  scanProgress: number;
  scanStage: string;
  setActiveWebsite: (website: Website | null) => void;
  addWebsite: (name: string, url: string) => void;
  removeWebsite: (id: string) => void;
  startScan: (websiteId: string) => Promise<void>;
  getWebsiteScans: (websiteId: string) => Scan[];
}

export const useWebsiteStore = create<WebsiteState>((set, get) => ({
  websites: mockWebsites,
  activeWebsite: null,
  scans: mockScans,
  isScanning: false,
  scanProgress: 0,
  scanStage: '',

  setActiveWebsite: (website) => set({ activeWebsite: website }),

  addWebsite: (name, url) => {
    const newWebsite: Website = {
      id: `ws-${Date.now()}`,
      name,
      url,
      ownerId: 'user-001',
      status: 'active',
      sslValid: true,
      lastScan: undefined,
      threatScore: 0,
      healthScore: 100,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ websites: [...state.websites, newWebsite] }));
  },

  removeWebsite: (id) => {
    set((state) => ({
      websites: state.websites.filter((w) => w.id !== id),
    }));
  },

  startScan: async (websiteId) => {
    const stages = [
      'Initializing scan...', 'Checking DNS records...', 'Analyzing SSL certificate...',
      'Scanning open ports...', 'Testing for SQL injection...', 'Testing for XSS vulnerabilities...',
      'Checking security headers...', 'Analyzing visual changes...', 'Running AI risk assessment...',
      'Generating report...', 'Scan complete.',
    ];

    set({ isScanning: true, scanProgress: 0, scanStage: stages[0] });

    for (let i = 0; i < stages.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));
      set({ scanProgress: ((i + 1) / stages.length) * 100, scanStage: stages[i] });
    }

    // Update website status
    set((state) => ({
      isScanning: false,
      websites: state.websites.map((w) =>
        w.id === websiteId
          ? { ...w, lastScan: new Date().toISOString(), status: 'active' as const }
          : w
      ),
    }));
  },

  getWebsiteScans: (websiteId) => {
    return get().scans.filter((s) => s.websiteId === websiteId);
  },
}));
