import React from 'react';

export const Badge = ({ variant = 'default', children, className = '' }) => {
  const variants = {
    // Green: Verified / High Score
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    // Blue: Website Available / Standard Info
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    // Orange: No Website Listed / High Priority Prospect
    orange: 'bg-amber-50 text-amber-700 border-amber-200',
    // Gray: Not Available / Neutral
    gray: 'bg-slate-100 text-slate-600 border-slate-200',
    // Purple: AI Feature / Special
    purple: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    // Red: Error / Not Interested
    red: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  const selectedClass = variants[variant] || variants.gray;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${selectedClass} ${className}`}
    >
      {children}
    </span>
  );
};

