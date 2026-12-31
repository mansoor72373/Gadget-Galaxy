import React from 'react';

export default function SearchInput({ value, onChange, placeholder = 'Search products', className = '' }) {
  return <label className={`block ${className}`}>
    <span className="sr-only">{placeholder}</span>
    <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="h-11 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/10" />
  </label>;
}
