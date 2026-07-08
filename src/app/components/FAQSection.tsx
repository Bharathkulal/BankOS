'use client';

import React, { useState, useRef, useEffect } from 'react';

const faqs = [
  {
    question: 'Who can register on the BankOS platform?',
    answer: 'BankOS is designed as a simulation and educational environment. Anyone can register as a customer to test the dashboard, open virtual checking or savings accounts, and perform simulated transactions.',
  },
  {
    question: 'How secure is the transaction processing engine?',
    answer: 'We enforce transaction consistency using PostgreSQL database transactions (ACID compliance) to guarantee funds are safely moved. Our APIs implement rate limiting, input validation via Zod schemas, and JWT rotation.',
  },
  {
    question: 'Can employees and administrators log into BankOS?',
    answer: 'Yes! The project includes a full role-based access control system (RBAC). Employees can verify customer profiles and approve KYC, managers handle loans and branch analytics, and administrators supervise global system variables and audit logs.',
  },
  {
    question: 'Is the system mobile responsive?',
    answer: 'Absolutely. BankOS uses Tailwind CSS utility layers and grid layouts, rendering a premium user interface across desktops, tablets, and mobile browser screen boundaries.',
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section id="faq" ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      <div className="dot-grid-bg absolute inset-0 opacity-20 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal-init">
          <p className="section-label text-muted-foreground mb-4">05 / Frequently Asked Questions</p>
          <h2 className="font-display font-bold text-4xl text-foreground mb-4">
            Everything you need <span className="gradient-text-cobalt">to know.</span>
          </h2>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border border-border rounded-xl bg-card transition-all overflow-hidden"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-semibold text-lg text-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className={`transform transition-transform duration-200 text-xl font-normal ${isOpen ? 'rotate-45' : ''}`}>
                    ＋
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[200px] border-t border-border p-6' : 'max-h-0'}`}
                >
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
