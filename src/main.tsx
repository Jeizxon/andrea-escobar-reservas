import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SalonStoreProvider } from '@/context/SalonStoreContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SalonStoreProvider>
      <App />
    </SalonStoreProvider>
  </StrictMode>,
);
