import React, { useState } from 'react';

interface TextFieldProps {
  id: string;
  label: string;
  type?: React.HTMLInputTypeAttribute;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  allowReveal?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
}

export default function TextField({ id, label, type = 'text', autoComplete, placeholder, required, minLength, allowReveal = false, value, onChange, error }: TextFieldProps) {
  const [revealed, setRevealed] = useState(false); const inputType = allowReveal && type === 'password' && revealed ? 'text' : type;
  return <label htmlFor={id} className="block text-sm font-medium text-slate-200"><span className="mb-2 block">{label}</span><span className="relative block"><input id={id} type={inputType} autoComplete={autoComplete} placeholder={placeholder} required={required} minLength={minLength} value={value} onChange={onChange ? (event) => onChange(event.target.value) : undefined} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`h-12 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/15 ${allowReveal && type === 'password' ? 'pr-20' : ''}`} />{allowReveal && type === 'password' && <button type="button" onClick={() => setRevealed((current) => !current)} aria-label={revealed ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-3 rounded-md px-2 text-xs font-semibold text-cyan-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">{revealed ? 'Hide' : 'Show'}</button>}</span>{error && <span id={`${id}-error`} className="mt-1.5 block text-xs text-rose-300">{error}</span>}</label>;
}
