import React, { useEffect } from 'react';

interface ToastProps {
  notification: NotificationItem;
  onDismiss: (id: string) => void;
  duration?: number;
}

const styles = {
  success: 'border-green-300 bg-green-50 text-green-950',
  error: 'border-red-300 bg-red-50 text-red-950',
  info: 'border-sky-300 bg-sky-50 text-sky-950',
};
const icons = { success: '✓', error: '!', info: 'i' };

export default function Toast({ notification, onDismiss, duration = 5000 }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(notification.id), duration);
    return () => window.clearTimeout(timer);
  }, [duration, notification.id, onDismiss]);

  return <li className={`pointer-events-auto flex w-full items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${styles[notification.type]}`} role={notification.type === 'error' ? 'alert' : 'status'}>
    <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">{icons[notification.type]}</span>
    <p className="min-w-0 flex-1 break-words text-sm font-medium">{notification.message}</p>
    <button type="button" aria-label="Dismiss notification" onClick={() => onDismiss(notification.id)} className="rounded px-1 text-lg leading-none opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-current">×</button>
  </li>;
}
