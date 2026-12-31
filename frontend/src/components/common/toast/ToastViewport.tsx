import React from 'react';
import { useNotifications } from '../../../hooks/useNotifications';
import Toast from './Toast';

export default function ToastViewport() {
  const { notifications, dismiss } = useNotifications();
  if (!notifications.length) return null;
  return <ul aria-label="Notifications" className="pointer-events-none fixed right-4 top-16 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:right-6">
    {notifications.map((notification) => <Toast key={notification.id} notification={notification} onDismiss={dismiss} />)}
  </ul>;
}
