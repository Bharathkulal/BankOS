'use client';

import React from 'react';
import AppLogo from './ui/AppLogo';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <AppLogo />
            <p className="text-sm text-slate-500 leading-relaxed mt-2">
              Next-generation simulation platform setting standards in digital retail and corporate financial management.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-4">Platform</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#security" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="#modules" className="hover:text-white transition-colors">Portals</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-4">Regulatory</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AML Compliance</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-4">Contact</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><span className="text-slate-500">Support:</span> support@bankos.example.com</li>
              <li><span className="text-slate-500">Corporate:</span> corp@bankos.example.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} BankOS. Created for portfolio and educational presentation.</p>
          <p>Secure • Smart • Scalable Banking Platform</p>
        </div>
      </div>
    </footer>
  );
}
