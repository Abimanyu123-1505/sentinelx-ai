'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Key, Users, Save, Mail, MessageSquare, Send } from 'lucide-react';
import { useAuthStore } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';

export default function SettingsPage() {
  const { user } = useAuthStore();
  const { addToast } = useUIStore();
  const [activeTab, setActiveTab] = useState('profile');

  const handleSave = () => {
    addToast({ title: 'Settings Saved', description: 'Your changes have been applied', variant: 'success' });
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api-keys', label: 'API Keys', icon: Key },
    { id: 'team', label: 'Team', icon: Users },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-bold mb-8">Settings</h1>

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 flex-shrink-0 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[var(--sx-red)]/10 text-[var(--sx-red)]'
                    : 'text-[var(--sx-text-muted)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)]'
                }`}>
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="card-sx p-6 space-y-6">
              <h2 className="text-lg font-semibold">Profile Settings</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                  style={{ background: 'var(--sx-gradient-purple)' }}>
                  {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                </div>
                <button className="btn-sx-secondary text-xs px-4 py-2 rounded-lg">Change Avatar</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Full Name</label>
                  <input type="text" defaultValue={user?.name || 'Security Admin'}
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                      text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
                </div>
                <div>
                  <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Email</label>
                  <input type="email" defaultValue={user?.email || 'admin@sentinelx.ai'}
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                      text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
                </div>
                <div>
                  <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Role</label>
                  <input type="text" defaultValue="Admin" disabled
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                      text-sm opacity-50" />
                </div>
                <div>
                  <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Organization</label>
                  <input type="text" defaultValue="SentinelX Security"
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                      text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
                </div>
              </div>
              <button onClick={handleSave} className="btn-sx-primary flex items-center gap-2 text-sm">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card-sx p-6 space-y-6">
              <h2 className="text-lg font-semibold">Notification Preferences</h2>
              {[
                { label: 'Email Alerts', desc: 'Receive alerts via email', icon: Mail, enabled: true },
                { label: 'Slack Notifications', desc: 'Send alerts to Slack channel', icon: MessageSquare, enabled: true },
                { label: 'Telegram Bot', desc: 'Receive alerts via Telegram', icon: Send, enabled: false },
                { label: 'Critical Only', desc: 'Only notify for critical severity', icon: Shield, enabled: false },
              ].map((pref) => {
                const Icon = pref.icon;
                return (
                  <div key={pref.label} className="flex items-center justify-between p-4 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[var(--sx-text-muted)]" />
                      <div>
                        <p className="text-sm font-medium">{pref.label}</p>
                        <p className="text-xs text-[var(--sx-text-muted)]">{pref.desc}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={pref.enabled} className="sr-only peer" />
                      <div className="w-10 h-5 rounded-full bg-[var(--sx-border)] peer-checked:bg-[var(--sx-cyan)] transition-colors
                        after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4
                        after:transition-transform peer-checked:after:translate-x-5"></div>
                    </label>
                  </div>
                );
              })}
              <div>
                <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Slack Webhook URL</label>
                <input type="url" placeholder="https://hooks.slack.com/services/..."
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                    text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
              </div>
              <button onClick={handleSave} className="btn-sx-primary flex items-center gap-2 text-sm">
                <Save className="w-4 h-4" /> Save Preferences
              </button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card-sx p-6 space-y-6">
              <h2 className="text-lg font-semibold">Security Settings</h2>
              <div>
                <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">Current Password</label>
                <input type="password" placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                    text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
              </div>
              <div>
                <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">New Password</label>
                <input type="password" placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                    text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
              </div>
              <div className="p-4 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Two-Factor Authentication</p>
                    <p className="text-xs text-[var(--sx-text-muted)]">Add an extra layer of security</p>
                  </div>
                  <button className="btn-sx-secondary text-xs px-4 py-2 rounded-lg">Enable 2FA</button>
                </div>
              </div>
              <button onClick={handleSave} className="btn-sx-primary flex items-center gap-2 text-sm">
                <Save className="w-4 h-4" /> Update Security
              </button>
            </div>
          )}

          {activeTab === 'api-keys' && (
            <div className="card-sx p-6 space-y-6">
              <h2 className="text-lg font-semibold">API Keys</h2>
              {[
                { name: 'OpenAI API Key', placeholder: 'sk-...' },
                { name: 'VirusTotal API Key', placeholder: 'Enter API key...' },
                { name: 'AbuseIPDB API Key', placeholder: 'Enter API key...' },
                { name: 'Resend API Key', placeholder: 're_...' },
              ].map((key) => (
                <div key={key.name}>
                  <label className="text-xs text-[var(--sx-text-secondary)] font-medium mb-1.5 block">{key.name}</label>
                  <input type="password" placeholder={key.placeholder}
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                      text-sm focus:outline-none focus:border-[var(--sx-cyan)] transition-all" />
                </div>
              ))}
              <button onClick={handleSave} className="btn-sx-primary flex items-center gap-2 text-sm">
                <Save className="w-4 h-4" /> Save API Keys
              </button>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="card-sx p-6 space-y-6">
              <h2 className="text-lg font-semibold">Team Management</h2>
              <div className="space-y-3">
                {[
                  { name: 'Security Admin', email: 'admin@sentinelx.ai', role: 'Admin' },
                  { name: 'Jane Analyst', email: 'jane@sentinelx.ai', role: 'Analyst' },
                  { name: 'Bob Viewer', email: 'bob@sentinelx.ai', role: 'Viewer' },
                ].map((member) => (
                  <div key={member.email} className="flex items-center justify-between p-4 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: 'var(--sx-gradient-purple)' }}>
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{member.name}</p>
                        <p className="text-xs text-[var(--sx-text-muted)]">{member.email}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[var(--sx-text-secondary)] font-medium px-3 py-1 rounded-full bg-[var(--sx-bg-card)] border border-[var(--sx-border)]">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
              <button className="btn-sx-secondary flex items-center gap-2 text-sm">
                <Users className="w-4 h-4" /> Invite Team Member
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
