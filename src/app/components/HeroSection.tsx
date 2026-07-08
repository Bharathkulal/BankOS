'use client';

import React, { useEffect, useRef } from 'react';

const floatingMetrics = [
  {
    label: 'Total Balance',
    value: '$2,847,392',
    change: '+12.4%',
    positive: true,
    icon: '◈',
    delay: 0,
  },
  {
    label: 'Active Transactions',
    value: '48,291',
    change: '+8.7%',
    positive: true,
    icon: '⬡',
    delay: 1.5,
  },
  {
    label: 'Loan Portfolio',
    value: '$18.4M',
    change: '-2.1%',
    positive: false,
    icon: '◇',
    delay: 3,
  },
  {
    label: 'Branches Online',
    value: '512 / 512',
    change: '99.99%',
    positive: true,
    icon: '◉',
    delay: 0.8,
  },
];

export default function HeroSection() {
  const blobRef1 = useRef<HTMLDivElement>(null);
  const blobRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (blobRef1?.current) {
        blobRef1.current.style.transform = `translate(${scrolled * 0.04}px, ${scrolled * 0.06}px)`;
      }
      if (blobRef2?.current) {
        blobRef2.current.style.transform = `translate(${-scrolled * 0.03}px, ${scrolled * 0.04}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden gradient-mesh-bg pt-16">
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-60 pointer-events-none" />
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      {/* Atmospheric blobs */}
      <div
        ref={blobRef1}
        className="absolute top-[10%] left-[5%] w-[500px] h-[500px] blob-primary opacity-60 pointer-events-none"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={blobRef2}
        className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] blob-accent opacity-50 pointer-events-none"
        style={{ willChange: 'transform' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-4rem)] py-16">

          {/* Left: Text */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <span className="tag-pill">v2.4 — Now Live</span>
              <span className="section-label text-muted-foreground">Enterprise Ready</span>
            </div>

            <h1 className="font-display font-bold text-hero text-foreground">
              Enterprise<br />
              Banking.<br />
              <span className="gradient-text-cobalt">Reimagined.</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              A full-stack banking platform built for modern financial institutions. Real-time analytics, multi-role portals, and military-grade security — all in one cohesive system.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/20"
              >
                Explore Features
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a
                href="#cta"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border bg-card text-foreground font-semibold text-sm hover:border-secondary hover:text-secondary transition-all duration-300"
              >
                View Demo
              </a>
            </div>

            {/* HUD stats row */}
            <div className="flex gap-8 pt-2 border-t border-border">
              <div>
                <p className="section-label text-muted-foreground mb-1">Customers</p>
                <p className="font-display font-semibold text-2xl text-foreground">100K+</p>
              </div>
              <div className="w-px bg-border" />
              <div>
                <p className="section-label text-muted-foreground mb-1">Uptime</p>
                <p className="font-display font-semibold text-2xl text-foreground">99.99%</p>
              </div>
              <div className="w-px bg-border" />
              <div>
                <p className="section-label text-muted-foreground mb-1">Transactions</p>
                <p className="font-display font-semibold text-2xl text-foreground">10M+</p>
              </div>
            </div>
          </div>

          {/* Right: Floating dashboard cards */}
          <div className="lg:col-span-7 relative h-[480px] md:h-[560px]">

            {/* Central dashboard card */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-full max-w-lg glass-card-light rounded-2xl shadow-2xl shadow-primary/10 p-6 float-card-slow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="section-label text-muted-foreground mb-1">Total Portfolio</p>
                  <p className="font-display font-bold text-3xl text-foreground">$48,291,847</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B4FD8" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
              </div>

              {/* Mini bar chart */}
              <div className="flex items-end gap-1.5 h-16 mb-4">
                {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100]?.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm transition-all"
                    style={{
                      height: `${h}%`,
                      background: i === 11
                        ? 'linear-gradient(180deg, #1B4FD8, #4F7EF7)'
                        : `rgba(27, 79, 216, ${0.15 + (i / 11) * 0.25})`,
                    }}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <div className="flex-1 bg-muted rounded-xl p-3">
                  <p className="section-label text-muted-foreground mb-1">Savings</p>
                  <p className="font-semibold text-foreground text-sm">$12.4M</p>
                </div>
                <div className="flex-1 bg-muted rounded-xl p-3">
                  <p className="section-label text-muted-foreground mb-1">Loans</p>
                  <p className="font-semibold text-foreground text-sm">$18.4M</p>
                </div>
                <div className="flex-1 bg-secondary/10 rounded-xl p-3">
                  <p className="section-label text-secondary mb-1">Active</p>
                  <p className="font-semibold text-secondary text-sm">512 ✓</p>
                </div>
              </div>
            </div>

            {/* Floating metric cards */}
            {floatingMetrics?.map((metric, i) => {
              const positions = [
                'top-4 left-0',
                'top-4 right-0',
                'bottom-4 left-0',
                'bottom-4 right-0',
              ];
              return (
                <div
                  key={i}
                  className={`absolute ${positions?.[i]} glass-card-light rounded-xl shadow-lg shadow-primary/8 p-4 w-44 float-card`}
                  style={{ animationDelay: `${metric?.delay}s` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary text-lg">{metric?.icon}</span>
                    <span
                      className={`text-xs font-semibold font-mono ${metric?.positive ? 'text-emerald-600' : 'text-red-500'}`}
                    >
                      {metric?.change}
                    </span>
                  </div>
                  <p className="section-label text-muted-foreground mb-0.5">{metric?.label}</p>
                  <p className="font-display font-semibold text-base text-foreground">{metric?.value}</p>
                </div>
              );
            })}

            {/* Debit card visual */}
            <div
              className="absolute left-1/2 bottom-0 -translate-x-1/2 w-56 h-32 rounded-2xl shadow-xl float-card-alt"
              style={{
                background: 'linear-gradient(135deg, #0A1628 0%, #1B4FD8 60%, #4F7EF7 100%)',
                animationDelay: '2s',
              }}
            >
              <div className="absolute inset-0 rounded-2xl p-4 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-8 h-6 rounded bg-accent/80" />
                  <span className="font-mono text-white/60 text-xs">VISA</span>
                </div>
                <div>
                  <p className="font-mono text-white/50 text-xs tracking-widest mb-1">•••• •••• •••• 4829</p>
                  <p className="font-display text-white font-semibold text-sm">BankOS Enterprise</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
