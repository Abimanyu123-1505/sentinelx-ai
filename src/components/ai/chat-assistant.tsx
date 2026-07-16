'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { useUIStore } from '@/stores/ui-store';
import { mockChatMessages } from '@/lib/mock-data';
import { ChatMessage } from '@/types';

const quickPrompts = [
  'Explain this vulnerability',
  'How do I fix it?',
  'Generate incident report',
  'Summarize website security',
  'Suggest mitigation',
];

const aiResponses: Record<string, string> = {
  'explain this vulnerability': `## Vulnerability Analysis\n\nThe detected vulnerability is a **SQL Injection** (SQLi) in the authentication endpoint. This allows attackers to manipulate database queries by injecting malicious SQL code through user input fields.\n\n**Impact:** Complete authentication bypass, data exfiltration, and potential database destruction.\n\n**CVSS Score:** 9.8 (Critical)`,
  'how do i fix it?': `## Remediation Steps\n\n1. **Use Parameterized Queries** — Replace all dynamic SQL with prepared statements\n2. **Input Validation** — Implement strict whitelist validation on all user inputs\n3. **WAF Rules** — Deploy Web Application Firewall rules to detect SQLi patterns\n4. **Least Privilege** — Ensure database accounts have minimal required permissions\n5. **Regular Testing** — Implement automated SQLi testing in your CI/CD pipeline`,
  'generate incident report': `## Incident Report — IR-2025-0142\n\n**Date:** ${new Date().toLocaleDateString()}\n**Severity:** Critical\n**Status:** Active Investigation\n\n**Summary:** Website defacement detected on nexuscorp.com with concurrent SQL injection vulnerability exploitation. Malicious JavaScript injected for credential theft.\n\n**Timeline:**\n- 10:00 — Visual change detected\n- 10:02 — AI analysis complete\n- 10:05 — Alert dispatched\n\n**Recommendation:** Immediate takedown and restore from backup.`,
  'summarize website security': `## Security Summary\n\n📊 **Overall Score:** 23/100 (Critical)\n\n**Active Threats:** 3\n- Website defacement (Header + Footer)\n- SQL Injection in login form\n- Malicious JS injection\n\n**Vulnerabilities:** 6 total\n- 2 Critical, 2 High, 1 Medium, 1 Low\n\n**Compliance:** Non-compliant — missing security headers and expired TLS configuration.`,
  'suggest mitigation': `## Mitigation Strategy\n\n### Immediate (0-24h)\n1. Enable maintenance mode on affected website\n2. Restore from last clean backup\n3. Rotate all credentials and API keys\n\n### Short-term (1-7 days)\n4. Patch SQL injection vulnerability\n5. Deploy Content Security Policy\n6. Enable Web Application Firewall\n\n### Long-term (1-4 weeks)\n7. Implement continuous monitoring\n8. Security awareness training\n9. Penetration testing program`,
};

export default function ChatAssistant() {
  const { chatOpen, toggleChat } = useUIStore();
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

    const key = content.trim().toLowerCase();
    const response = aiResponses[key] || `I've analyzed your request: "${content}"\n\nBased on the current security posture of your monitored websites, here are my findings:\n\n1. **Risk Level:** The overall risk remains elevated due to active threats on nexuscorp.com\n2. **Recommendation:** Focus remediation efforts on the critical SQL injection vulnerability first\n3. **Next Steps:** I recommend running a full scan after applying the suggested fixes\n\nWould you like me to elaborate on any specific aspect?`;

    const aiMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={toggleChat}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl pulse-glow"
            style={{ background: 'var(--sx-gradient-red)' }}
          >
            <MessageSquare className="w-6 h-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[420px] h-[600px] rounded-2xl glass-strong flex flex-col overflow-hidden shadow-2xl"
            style={{ border: '1px solid var(--sx-border)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--sx-border)]"
              style={{ background: 'rgba(22, 22, 31, 0.95)' }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--sx-gradient-red)' }}>
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">AI Security Assistant</h3>
                  <div className="flex items-center gap-1">
                    <span className="status-dot status-dot-active" />
                    <span className="text-[10px] text-[var(--sx-green)]">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={toggleChat} className="text-[var(--sx-text-muted)] hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] ${
                    msg.role === 'user'
                      ? 'bg-[var(--sx-red)]/20 border border-[var(--sx-red)]/20 rounded-2xl rounded-br-sm'
                      : 'bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)] rounded-2xl rounded-bl-sm'
                  } px-4 py-3`}>
                    <div className="flex items-center gap-2 mb-1">
                      {msg.role === 'assistant' ? (
                        <Sparkles className="w-3 h-3 text-[var(--sx-cyan)]" />
                      ) : (
                        <User className="w-3 h-3 text-[var(--sx-red)]" />
                      )}
                      <span className="text-[10px] text-[var(--sx-text-muted)]">
                        {msg.role === 'assistant' ? 'SentinelX AI' : 'You'}
                      </span>
                    </div>
                    <div className="text-xs text-[var(--sx-text-secondary)] leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)] rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-3 h-3 text-[var(--sx-cyan)] animate-spin" />
                      <span className="text-xs text-[var(--sx-text-muted)]">Analyzing...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto border-t border-[var(--sx-border)]">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="flex-shrink-0 text-[10px] px-3 py-1.5 rounded-full border border-[var(--sx-border)]
                    text-[var(--sx-text-muted)] hover:text-[var(--sx-cyan)] hover:border-[var(--sx-cyan)] transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="px-4 py-3 border-t border-[var(--sx-border)]">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about security..."
                  className="flex-1 py-2 px-3 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                    text-sm text-[var(--sx-text-primary)] placeholder-[var(--sx-text-muted)]
                    focus:outline-none focus:border-[var(--sx-cyan)] transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-9 h-9 rounded-lg flex items-center justify-center disabled:opacity-30 transition-opacity"
                  style={{ background: 'var(--sx-gradient-red)' }}
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
