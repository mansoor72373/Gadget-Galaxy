import React from 'react';

export default function SelectField({ label, value, onChange, options, className = '' }) {
  return <label className={`block text-sm font-medium ${className}`}>
    <span className="mb-1 block">{label}</span>
    <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/10">
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  </label>;
}
