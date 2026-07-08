'use client';

import React, { useRef, useEffect } from 'react';

const securityFeatures = [
  {
    id: 'jwt',
    title: 'JWT Auth',
    description: 'RS256-signed access tokens with 15-minute expiry and cryptographically secure refresh token rotation. Zero-trust architecture enforced at every API boundary.',
    badge: 'RFC 7519',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    colSpan: 'md:col-span-2',
    iconColor: 'text-[#3B82F6]',
  },
  {
    id: 'encryption',
    title: 'AES-256 Encryption',
    description: 'End-to-end encryption for all data at rest and in transit using AES-256-GCM.',
    badge: 'FIPS 140-2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    iconColor: 'text-amber-500',
  },
  {
    id: 'rbac',
    title: 'RBAC',
    description: 'Granular role-based access with permission inheritance.',
    badge: 'NIST SP 800-53',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    iconColor: 'text-[#3B82F6]',
  },
  {
    id: 'audit',
    title: 'Audit Logs',
    description: 'Tamper-proof audit trail for every action.',
    badge: 'SOC 2 Type II',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    iconColor: 'text-amber-500',
  },
  {
    id: 'validation',
    title: 'Input Validation',
    description: 'Schema-level validation with Zod preventing injection attacks.',
    badge: 'OWASP Top 10',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    iconColor: 'text-[#3B82F6]',
  },
];

export default function SecuritySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const handleMouseMove = (e: MouseEvent) => {
      group.querySelectorAll<HTMLElement>('.spotlight-card-light').forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    };
    group.addEventListener('mousemove', handleMouseMove);
    return () => group.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );
    section.querySelectorAll('.reveal-init').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="security" ref={sectionRef} className="py-24 bg-[#030712] relative overflow-hidden dark">
      {/* Light glow effects */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-20 blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #1e3a8a 0%, transparent 70%)' }} />
      <div className="absolute top-1/3 right-[-10%] w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #1e3b8a 0%, transparent 70%)' }} />
      <div className="absolute inset-0 dot-grid-bg-dark opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 reveal-init">
          <div className="lg:col-span-7">
            <h2 className="font-serif font-medium text-white mb-0" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
              Security is not a<br />
              feature. <span className="gradient-text-gold font-serif">It's the foundation.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-400 text-base leading-relaxed max-w-md">
              Every layer of BankOS is designed with financial-grade security standards — from the database to the browser.
            </p>
          </div>
        </div>

        {/* Center Radar Shield Animation */}
        <div className="flex justify-center items-center mb-16 reveal-init">
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Outer dotted circle */}
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-700/60 animate-[spin_40s_linear_infinite]" />
            {/* Middle solid circle */}
            <div className="absolute inset-3 rounded-full border border-slate-800 flex items-center justify-center">
              {/* Inner circle */}
              <div className="absolute inset-3 rounded-full border border-slate-700/40 flex items-center justify-center bg-slate-950">
                {/* Shield Icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 11 11 13 15 9" stroke="#10B981" strokeWidth="2.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div
          ref={groupRef}
          className="spotlight-group-light grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"
        >
          {securityFeatures.map((feat) => (
            <div
              key={feat.id}
              className={`spotlight-card-light rounded-2xl p-6 bg-[#090d16]/60 border border-slate-900 reveal-init card-hover-lift flex flex-col justify-between ${feat.colSpan}`}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center bg-slate-900/80 ${feat.iconColor} border border-slate-800`}
                  >
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 px-2.5 py-0.5 rounded-full bg-slate-900/30 border border-slate-800">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-slate-100 mb-2">{feat.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feat.description}</p>
              </div>
            </div>
          ))}

          {/* Row 3: Rate Limiting & DDoS Protection (Full width with stats) */}
          <div className="spotlight-card-light rounded-2xl p-6 bg-[#090d16]/60 border border-slate-900 reveal-init card-hover-lift md:col-span-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="relative z-10 flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-900/80 text-amber-500 border border-slate-800">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-slate-100">Rate Limiting & DDoS Protection</h3>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                Adaptive rate limiting with IP-based throttling, distributed request queuing, and automatic threat mitigation at the edge — protecting every endpoint from abuse.
              </p>
            </div>

            {/* Stats section */}
            <div className="relative z-10 flex items-center gap-8 pl-0 md:pl-8 border-t md:border-t-0 md:border-l border-slate-800/80 pt-6 md:pt-0 w-full md:w-auto">
              <div className="flex-1 md:flex-initial text-center md:text-left">
                <div className="text-3xl font-bold font-mono text-white">0ms</div>
                <div className="text-[9px] uppercase tracking-wider text-slate-500 whitespace-nowrap mt-0.5">Threat Response</div>
              </div>
              <div className="h-10 w-px bg-slate-800/80 hidden md:block" />
              <div className="flex-1 md:flex-initial text-center md:text-left">
                <div className="text-3xl font-bold font-mono text-white">100%</div>
                <div className="text-[9px] uppercase tracking-wider text-slate-500 whitespace-nowrap mt-0.5">Endpoint Coverage</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
