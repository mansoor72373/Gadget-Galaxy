import axios from 'axios';

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const apiNotification = error.response?.data?.notification;
    if (apiNotification?.type === 'error' && typeof apiNotification.message === 'string') return apiNotification.message;
    const responseMessage = error.response?.data?.message;
    if (typeof responseMessage === 'string') return responseMessage;
    if (Array.isArray(responseMessage)) return responseMessage.join(', ');
    if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
    if (!error.response) return 'The server could not be reached. Check your connection and try again.';
  }
  return 'Something went wrong. Please try again.';
}
