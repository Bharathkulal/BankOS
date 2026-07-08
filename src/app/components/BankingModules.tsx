'use client';

import React, { useRef, useEffect } from 'react';

const modules = [
  {
    role: 'Customer',
    tagline: 'Self-Service Banking',
    description: 'Full-featured mobile and web portal for account management, fund transfers, loan applications, and real-time transaction history.',
    capabilities: ['Account Overview', 'Fund Transfers', 'Loan Application', 'Card Controls', 'Statement Export'],
    accent: '#1B4FD8',
    number: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    role: 'Employee',
    tagline: 'Operational Efficiency',
    description: 'Teller and relationship manager tools for processing transactions, onboarding customers, and managing daily branch operations.',
    capabilities: ['Customer Onboarding', 'Transaction Processing', 'KPI Tracking', 'Shift Management', 'Cross-sell Tools'],
    accent: '#C8965A',
    number: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    role: 'Branch Manager',
    tagline: 'Branch Intelligence',
    description: 'Oversight dashboard for approvals, staff performance monitoring, portfolio health, and compliance reporting across the branch.',
    capabilities: ['Loan Approvals', 'Staff Performance', 'Branch Analytics', 'Compliance Reports', 'Exception Handling'],
    accent: '#1B4FD8',
    number: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    role: 'Administrator',
    tagline: 'System Command',
    description: 'Root-level control over the entire BankOS deployment — user management, system configuration, security policies, and audit oversight.',
    capabilities: ['User Management', 'System Config', 'Security Policies', 'Audit Oversight', 'Module Toggles'],
    accent: '#C8965A',
    number: '04',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M20 12h-2M6 12H4m14.66-7.34l-1.41 1.41M6.75 17.25l-1.41 1.41M12 4V2m0 20v-2"/>
      </svg>
    ),
  },
];

export default function BankingModules() {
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
    <section id="modules" ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      <div className="line-grid-bg absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="mb-16 reveal-init">
          <p className="section-label text-muted-foreground mb-4">04 / Role-Based Portals</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display font-bold text-section-title text-foreground max-w-lg">
              One platform.{' '}
              <span className="gradient-text-cobalt">Four distinct experiences.</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              Each role gets a purpose-built interface tailored to their workflows — no bloat, no unnecessary complexity.
            </p>
          </div>
        </div>

        {/* 4-col module grid */}
        <div
          ref={groupRef}
          className="spotlight-group-light grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {modules.map((mod, i) => (
            <div
              key={mod.role}
              className="spotlight-card-light rounded-2xl p-6 reveal-init flex flex-col justify-between min-h-[380px] card-hover-lift"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative z-10">
                {/* Number */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${mod.accent}18`, color: mod.accent }}
                  >
                    {mod.icon}
                  </div>
                  <span
                    className="font-mono text-3xl font-bold"
                    style={{ color: `${mod.accent}20` }}
                  >
                    {mod.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-1">{mod.role}</h3>
                <p className="section-label mb-3" style={{ color: mod.accent }}>{mod.tagline}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{mod.description}</p>

                {/* Capabilities list */}
                <ul className="flex flex-col gap-2">
                  {mod.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: mod.accent }}
                      />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA */}
              <div className="relative z-10 mt-6 pt-4 border-t border-border">
                <span
                  className="text-sm font-semibold flex items-center gap-1.5 hover:gap-3 transition-all cursor-pointer"
                  style={{ color: mod.accent }}
                >
                  Explore portal
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
