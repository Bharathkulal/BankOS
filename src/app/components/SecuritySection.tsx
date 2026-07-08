'use client';

import React, { useRef, useEffect } from 'react';

const securityFeatures = [
  {
    id: 'jwt',
    title: 'JWT Auth',
    description: 'RS256-signed access tokens with 15-minute expiry and cryptographically secure refresh token rotation. Zero-trust architecture enforced at every API boundary.',
    badge: 'RFC 7519',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    colSpan: 'md:col-span-2',
    large: true,
  },
  {
    id: 'encryption',
    title: 'AES-256 Encryption',
    description: 'End-to-end encryption for all data at rest and in transit using AES-256-GCM.',
    badge: 'FIPS 140-2',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        <circle cx="12" cy="16" r="1" fill="currentColor"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    large: false,
  },
  {
    id: 'rbac',
    title: 'RBAC',
    description: 'Granular role-based access with permission inheritance.',
    badge: 'NIST SP 800-53',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="8" r="4"/>
        <path d="M20 21a8 8 0 1 0-16 0"/>
        <path d="M18 14l2 2 4-4" strokeWidth="2"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    large: false,
  },
  {
    id: 'audit',
    title: 'Audit Logs',
    description: 'Tamper-proof audit trail for every action.',
    badge: 'SOC 2 Type II',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    large: false,
  },
  {
    id: 'validation',
    title: 'Input Validation',
    description: 'Schema-level validation with Zod preventing injection attacks.',
    badge: 'OWASP Top 10',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    large: false,
  },
  {
    id: 'rate-limiting',
    title: 'Rate Limiting & DDoS Prevention',
    description: 'Cloudflare security boundaries and Express middleware rate limiting protecting endpoints from brute force attempts and high-velocity DDoS traffic.',
    badge: '100% Uptime Guarantee',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    colSpan: 'md:col-span-3',
    large: false,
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
    <section id="security" ref={sectionRef} className="py-20 bg-slate-950 relative overflow-hidden dark">
      {/* Light glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 dot-grid-bg-dark opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="mb-16 reveal-init">
          <p className="section-label text-slate-500 mb-4">03 / Built-in Security</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display font-bold text-section-title text-slate-100 max-w-lg">
              Security is not a feature.{' '}
              <span className="gradient-text-cobalt">It's the foundation.</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed max-w-sm">
              BankOS uses multiple layers of state-of-the-art security checks to safeguard operations at every level.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div
          ref={groupRef}
          className="spotlight-group-light grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {securityFeatures.map((feat) => (
            <div
              key={feat.id}
              className={`spotlight-card-light rounded-2xl p-6 bg-slate-900/40 border border-slate-800 reveal-init card-hover-lift flex flex-col justify-between ${feat.colSpan} ${feat.large ? 'min-h-[250px]' : ''}`}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-800/80 text-blue-500 border border-slate-700"
                  >
                    {feat.icon}
                  </div>
                  <span className="text-xs font-mono text-slate-500 px-2.5 py-1 rounded-full bg-slate-800/30 border border-slate-800">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-slate-100 mb-2">{feat.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
