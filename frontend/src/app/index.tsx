import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux';
import { store } from '../store';
import ToastViewport from '../components/common/toast/ToastViewport';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root was not found');

createRoot(rootElement).render(
  <React.StrictMode>
    <Provider store={store}><App /><ToastViewport /></Provider>
  </React.StrictMode>,
);
