import React from 'react';

export default function StatusBadge({ status }) {
  const isActive = status === 'active';
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
      isActive
        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
        : 'bg-red-50 text-red-700 border border-red-200/60'
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-red-500'}`} />
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
}