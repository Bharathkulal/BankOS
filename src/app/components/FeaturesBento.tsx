'use client';

import React, { useRef, useEffect } from 'react';

const features = [
  {
    id: 'authentication',
    title: 'Authentication',
    description: 'Multi-factor auth, biometric login, and session management with JWT refresh token rotation.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2',
    accent: '#1B4FD8',
    large: true,
  },
  {
    id: 'transactions',
    title: 'Transactions',
    description: 'Real-time ledger with ACID compliance.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#C8965A',
    large: false,
  },
  {
    id: 'transfers',
    title: 'Transfers',
    description: 'Instant domestic and international wire transfers.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#1B4FD8',
    large: false,
  },
  {
    id: 'loans',
    title: 'Loans',
    description: 'Automated underwriting and repayment scheduling.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#C8965A',
    large: false,
  },
  {
    id: 'cards',
    title: 'Cards',
    description: 'Virtual and physical card issuance with spend controls.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
        <line x1="1" y1="10" x2="23" y2="10"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#1B4FD8',
    large: false,
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Live dashboards, trend forecasting, and portfolio health scoring powered by real-time data pipelines.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    accent: '#1B4FD8',
    large: false,
  },
  {
    id: 'reports',
    title: 'Reports',
    description: 'Regulatory exports.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#C8965A',
    large: false,
  },
  {
    id: 'employee',
    title: 'Employee Portal',
    description: 'Staff management, shift scheduling, and KPI tracking.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#1B4FD8',
    large: false,
  },
  {
    id: 'accounts',
    title: 'Accounts',
    description: 'Multi-currency accounts with interest calculation.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#C8965A',
    large: false,
  },
  {
    id: 'admin',
    title: 'Admin Portal',
    description: 'System-wide configuration and audit controls.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M20 12h-2M6 12H4m14.66-7.34l-1.41 1.41M6.75 17.25l-1.41 1.41M12 4V2m0 20v-2"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#1B4FD8',
    large: false,
  },
  {
    id: 'manager',
    title: 'Manager Portal',
    description: 'Branch oversight and approval workflows.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#C8965A',
    large: false,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Push, SMS, and email alerts with priority routing.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    accent: '#1B4FD8',
    large: false,
  },
];

export default function FeaturesBento() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Spotlight mouse tracking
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
    <section id="features" ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      <div className="dot-grid-bg absolute inset-0 opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="mb-16 reveal-init">
          <p className="section-label text-muted-foreground mb-4">02 / Platform Capabilities</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display font-bold text-section-title text-foreground max-w-lg">
              Everything a modern bank needs,{' '}
              <span className="gradient-text-cobalt">built in.</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              12 integrated modules covering every touchpoint — from customer onboarding to regulatory reporting.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div
          ref={groupRef}
          className="spotlight-group-light grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          {/* Card 1: Authentication — cs-2 rs-2 */}
          <div className={`spotlight-card-light rounded-2xl p-6 md:p-8 reveal-init delay-100 md:col-span-2 md:row-span-2 flex flex-col justify-between min-h-[280px] card-hover-lift`}>
            <div className="relative z-10">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${features[0].accent}18`, color: features[0].accent }}
              >
                {features[0].icon}
              </div>
              <h3 className="font-display font-semibold text-2xl text-foreground mb-3">{features[0].title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{features[0].description}</p>
            </div>
            <div className="relative z-10 mt-6 flex gap-2 flex-wrap">
              {['JWT', 'MFA', 'Biometric', 'SSO'].map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>
          </div>

          {/* Row 1 col 3: Transactions */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-200 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[1].accent}18`, color: features[1].accent }}
              >
                {features[1].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[1].title}</h3>
              <p className="text-muted-foreground text-sm">{features[1].description}</p>
            </div>
          </div>

          {/* Row 1 col 4: Transfers */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-300 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[2].accent}18`, color: features[2].accent }}
              >
                {features[2].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[2].title}</h3>
              <p className="text-muted-foreground text-sm">{features[2].description}</p>
            </div>
          </div>

          {/* Row 2 col 3: Loans */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-200 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[3].accent}18`, color: features[3].accent }}
              >
                {features[3].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[3].title}</h3>
              <p className="text-muted-foreground text-sm">{features[3].description}</p>
            </div>
          </div>

          {/* Row 2 col 4: Cards */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-300 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[4].accent}18`, color: features[4].accent }}
              >
                {features[4].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[4].title}</h3>
              <p className="text-muted-foreground text-sm">{features[4].description}</p>
            </div>
          </div>

          {/* Row 3 col 1-2: Analytics */}
          <div className="spotlight-card-light rounded-2xl p-5 md:p-6 reveal-init delay-100 md:col-span-2 flex flex-col gap-4 card-hover-lift">
            <div className="relative z-10 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${features[5].accent}18`, color: features[5].accent }}
              >
                {features[5].icon}
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[5].title}</h3>
                <p className="text-muted-foreground text-sm">{features[5].description}</p>
              </div>
            </div>
            {/* Mini sparkline */}
            <div className="relative z-10 flex items-end gap-1 h-10">
              {[30, 55, 40, 70, 50, 85, 60, 90, 75, 100, 80, 95].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background: `rgba(27, 79, 216, ${0.1 + (i / 11) * 0.5})`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Row 3 col 3: Reports */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-200 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[6].accent}18`, color: features[6].accent }}
              >
                {features[6].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[6].title}</h3>
              <p className="text-muted-foreground text-sm">{features[6].description}</p>
            </div>
          </div>

          {/* Row 3 col 4: Employee Portal */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-300 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[7].accent}18`, color: features[7].accent }}
              >
                {features[7].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[7].title}</h3>
              <p className="text-muted-foreground text-sm">{features[7].description}</p>
            </div>
          </div>

          {/* Row 4 col 1: Accounts */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-100 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[8].accent}18`, color: features[8].accent }}
              >
                {features[8].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[8].title}</h3>
              <p className="text-muted-foreground text-sm">{features[8].description}</p>
            </div>
          </div>

          {/* Row 4 col 2: Admin Portal */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-200 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[9].accent}18`, color: features[9].accent }}
              >
                {features[9].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[9].title}</h3>
              <p className="text-muted-foreground text-sm">{features[9].description}</p>
            </div>
          </div>

          {/* Row 4 col 3: Manager Portal */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-300 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[10].accent}18`, color: features[10].accent }}
              >
                {features[10].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[10].title}</h3>
              <p className="text-muted-foreground text-sm">{features[10].description}</p>
            </div>
          </div>

          {/* Row 4 col 4: Notifications */}
          <div className="spotlight-card-light rounded-2xl p-5 reveal-init delay-400 flex flex-col gap-3 card-hover-lift">
            <div className="relative z-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${features[11].accent}18`, color: features[11].accent }}
              >
                {features[11].icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{features[11].title}</h3>
              <p className="text-muted-foreground text-sm">{features[11].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
