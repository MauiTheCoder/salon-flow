import React from 'react';

export function Badge({ className = '', variant = 'default', children, ...props }) {
  const variants = {
    default: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    outline: 'border border-slate-200 bg-transparent',
    destructive: 'bg-red-100 text-red-900 hover:bg-red-200',
  };

  return (
    <div
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
