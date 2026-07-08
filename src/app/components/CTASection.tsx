'use client';

import React, { useRef, useEffect } from 'react';

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef?.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.2 }
    );
    section?.querySelectorAll('.reveal-init')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="cta" ref={sectionRef} className="py-24 bg-primary relative overflow-hidden text-primary-foreground">
      {/* Atmospheric blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 blob-primary opacity-40 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(79,126,247,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(200,150,90,0.2) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      <div className="dot-grid-bg-dark absolute inset-0 opacity-30 pointer-events-none" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 md:px-10 text-center relative z-10">
        <div className="reveal-init">
          <p className="section-label text-white/40 mb-6">Ready to modernize?</p>
          <h2 className="font-display font-bold text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
            Ready to Experience<br />
            <span className="gradient-text-gold">Modern Banking?</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            Join 100K+ customers and 500+ branches already running on BankOS. Enterprise-grade infrastructure, delivered in weeks — not months.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-bold text-sm hover:bg-accent hover:text-white transition-all duration-300 shadow-xl shadow-black/20"
            >
              Launch BankOS
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              View GitHub
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap gap-6 justify-center items-center">
            {['PCI DSS Level 1', 'SOC 2 Type II', 'FIPS 140-2', 'ISO 27001']?.map((badge) => (
              <div key={badge} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4F7EF7" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span className="section-label text-white/60">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
