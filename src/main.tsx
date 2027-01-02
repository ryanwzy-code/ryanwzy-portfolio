import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './design-system/tokens/raw.css';
import './design-system/tokens/semantic.css';
import './design-system/tokens/components.css';
import './design-system/tokens/chamfer-stroke.css';
import './design-system/debug/debug.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
