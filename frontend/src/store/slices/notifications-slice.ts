import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NotificationsState { items: NotificationItem[] }
const initialState: NotificationsState = { items: [] };

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    showNotification(state, action: PayloadAction<NotificationItem>) { state.items.push(action.payload); },
    dismissNotification(state, action: PayloadAction<string>) { state.items = state.items.filter((item) => item.id !== action.payload); },
    dismissAllNotifications(state) { state.items = []; },
  },
});

export const { showNotification, dismissNotification, dismissAllNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;
