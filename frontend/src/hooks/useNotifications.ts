import { useCallback } from 'react';
import { dismissNotification, showNotification } from '../store/slices/notifications-slice';
import { selectNotifications } from '../store/selectors/notification-selectors';
import { useAppDispatch, useAppSelector } from './useAppRedux';

function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useNotifications() {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(selectNotifications);
  const push = useCallback((type: NotificationType, message: string) => dispatch(showNotification({ id: createId(), type, message })), [dispatch]);
  return {
    notifications,
    success: useCallback((message: string) => push('success', message), [push]),
    error: useCallback((message: string) => push('error', message), [push]),
    info: useCallback((message: string) => push('info', message), [push]),
    dismiss: useCallback((id: string) => dispatch(dismissNotification(id)), [dispatch]),
  };
}
