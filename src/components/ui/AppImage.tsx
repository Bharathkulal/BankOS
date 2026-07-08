'use client';

import React from 'react';

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function AppImage({ src, alt, className = '' }: AppImageProps) {
  // Simple fallback image styling since we are in static simulation mode
  return (
    <div className={`relative overflow-hidden bg-muted flex items-center justify-center text-xs text-muted-foreground border border-border rounded-xl ${className}`}>
      <span>{alt}</span>
    </div>
  );
}
