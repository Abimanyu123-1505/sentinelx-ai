'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Globe, Plus, Search, Scan, Eye, Trash2, ShieldCheck, ShieldX,
  ExternalLink, Loader2, MoreVertical
} from 'lucide-react';
import { useWebsiteStore } from '@/stores/website-store';
import { useUIStore } from '@/stores/ui-store';
import { formatRelativeTime, getStatusColor } from '@/utils/formatters';

export default function WebsitesPage() {
  const { websites, addWebsite, removeWebsite, startScan, isScanning, scanProgress, scanStage } = useWebsiteStore();
  const { addToast } = useUIStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [scanningId, setScanningId] = useState<string | null>(null);

  const filtered = websites.filter(
    (w) =>
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    if (!newName || !newUrl) return;
    addWebsite(newName, newUrl);
    setShowAddModal(false);
    setNewName('');
    setNewUrl('');
    addToast({ title: 'Website Added', description: `${newName} is now being monitored`, variant: 'success' });
  };

  const handleScan = async (id: string) => {
    setScanningId(id);
    addToast({ title: 'Scan Started', description: 'Full security scan initiated', variant: 'default' });
    await startScan(id);
    setScanningId(null);
    addToast({ title: 'Scan Complete', description: 'Security scan finished successfully', variant: 'success' });
  };

  const handleDelete = (id: string, name: string) => {
    removeWebsite(id);
    addToast({ title: 'Website Removed', description: `${name} has been removed`, variant: 'warning' });
  };

  const getStatusIcon = (status: string) => {
    if (status === 'compromised') return <ShieldX className="w-4 h-4 text-[var(--sx-red)]" />;
    return <ShieldCheck className="w-4 h-4 text-[var(--sx-green)]" />;
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Websites</h1>
          <p className="text-[var(--sx-text-muted)] text-sm mt-1">Manage and monitor your web assets</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-sx-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Website
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--sx-text-muted)]" />
        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search websites..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--sx-bg-card)] border border-[var(--sx-border)]
            text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
      </div>

      {/* Scanning Progress */}
      {isScanning && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
          className="card-sx p-4 mb-6 card-glow-cyan">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-[var(--sx-cyan)] animate-spin" />
              <span className="text-sm font-medium">{scanStage}</span>
            </div>
            <span className="text-xs text-[var(--sx-cyan)]">{Math.round(scanProgress)}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[var(--sx-bg-tertiary)]">
            <motion.div className="h-full rounded-full" style={{ background: 'var(--sx-gradient-cyan)', width: `${scanProgress}%` }}
              transition={{ duration: 0.3 }} />
          </div>
        </motion.div>
      )}

      {/* Website Table */}
      <div className="card-sx overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--sx-border)]">
                {['Website', 'Status', 'SSL', 'Last Scan', 'Threat Score', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-[var(--sx-text-muted)] px-6 py-4 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((website, i) => (
                <motion.tr key={website.id}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-[var(--sx-border)] hover:bg-[var(--sx-bg-card-hover)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[var(--sx-bg-tertiary)] flex items-center justify-center">
                        <Globe className="w-4 h-4 text-[var(--sx-text-muted)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{website.name}</p>
                        <p className="text-xs text-[var(--sx-text-muted)]">{website.url}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`status-dot ${
                        website.status === 'active' ? 'status-dot-active' :
                        website.status === 'compromised' ? 'status-dot-danger' :
                        website.status === 'scanning' ? 'status-dot-scanning' :
                        'bg-gray-500'}`} />
                      <span className={`text-xs font-medium capitalize ${getStatusColor(website.status)}`}>
                        {website.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusIcon(website.sslValid ? 'active' : 'compromised')}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-[var(--sx-text-secondary)]">
                      {website.lastScan ? formatRelativeTime(website.lastScan) : 'Never'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-[var(--sx-bg-tertiary)]">
                        <div className="h-full rounded-full" style={{
                          width: `${website.threatScore}%`,
                          background: website.threatScore >= 70 ? 'var(--sx-red)' :
                            website.threatScore >= 40 ? 'var(--sx-orange)' : 'var(--sx-green)',
                        }} />
                      </div>
                      <span className="text-xs font-medium" style={{
                        color: website.threatScore >= 70 ? 'var(--sx-red)' :
                          website.threatScore >= 40 ? 'var(--sx-orange)' : 'var(--sx-green)',
                      }}>
                        {website.threatScore}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleScan(website.id)} disabled={scanningId === website.id}
                        className="p-2 rounded-lg text-[var(--sx-text-muted)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-cyan)] transition-colors disabled:opacity-30"
                        title="Scan">
                        {scanningId === website.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Scan className="w-4 h-4" />}
                      </button>
                      <Link href={`/websites/${website.id}`}
                        className="p-2 rounded-lg text-[var(--sx-text-muted)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)] transition-colors"
                        title="View">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleDelete(website.id, website.name)}
                        className="p-2 rounded-lg text-[var(--sx-text-muted)] hover:bg-[var(--sx-red)]/10 hover:text-[var(--sx-red)] transition-colors"
                        title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Website Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="card-sx p-6 w-full max-w-md">
            <h2 className="text-lg font-bold mb-4">Add Website</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Website Name</label>
                <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                    text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all"
                  placeholder="My Website" />
              </div>
              <div>
                <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">URL</label>
                <input type="url" value={newUrl} onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                    text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all"
                  placeholder="https://example.com" />
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)}
                className="flex-1 btn-sx-secondary py-2.5 rounded-lg text-sm">Cancel</button>
              <button onClick={handleAdd}
                className="flex-1 btn-sx-primary py-2.5 rounded-lg text-sm flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add & Monitor
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
