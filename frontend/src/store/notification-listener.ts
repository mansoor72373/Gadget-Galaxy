import { createListenerMiddleware, isRejectedWithValue } from '@reduxjs/toolkit';
import { showNotification } from './slices/notifications-slice';

export const notificationListener = createListenerMiddleware();

notificationListener.startListening({
  matcher: isRejectedWithValue,
  effect: (action, listenerApi) => {
    if (typeof action.payload !== 'string') return;
    const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    listenerApi.dispatch(showNotification({ id, type: 'error', message: action.payload }));
  },
});
