import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import './App.css';
import ThemeProvider from './context/ThemeProvider.tsx'
import { ToastProvider } from './components/AppNotife.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <ThemeProvider>
        <App/>
      </ThemeProvider>
    </ToastProvider>
  </StrictMode>
)
