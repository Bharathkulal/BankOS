'use client';

import React from 'react';

export default function AppLogo() {
  return (
    <div className="flex items-center gap-2.5 font-display font-bold text-lg text-foreground">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1B4FD8] to-[#4F7EF7] flex items-center justify-center text-white shadow-md shadow-primary/20">
        <span className="font-sans text-xl">B</span>
      </div>
      <span className="tracking-tight">Bank<span className="text-[#1B4FD8]">OS</span></span>
    </div>
  );
}
