import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../src/App.tsx';
import { ThemeProvider } from './context/theme/ThemeProvider.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
