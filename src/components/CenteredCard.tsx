import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const CenteredCard: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`flex flex-col items-center justify-center bg-white/90 rounded-3xl shadow-2xl border border-indigo-100 p-12 max-w-xl w-full mx-auto ${className}`}>
    {children}
  </div>
);
