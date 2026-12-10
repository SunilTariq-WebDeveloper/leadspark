import React from 'react';

export const Skeleton = ({ className = '', rounded = 'rounded-md' }) => {
  return (
    <div className={`animate-pulse bg-slate-200 ${rounded} ${className}`} />
  );
};

export const TableSkeleton = ({ rows = 5, cols = 8 }) => {
  return (
    <div className="w-full space-y-3">
      <div className="h-10 bg-slate-100 rounded-lg animate-pulse" />
      {Array.from({ length: rows }).map((_, rIdx) => (
        <div key={rIdx} className="flex gap-4 p-4 border border-slate-100 rounded-lg bg-white items-center">
          {Array.from({ length: cols }).map((_, cIdx) => (
            <div key={cIdx} className="h-4 bg-slate-200 rounded flex-1 animate-pulse" />
          ))}
        </div>
      ))}
    </div>
  );
};

