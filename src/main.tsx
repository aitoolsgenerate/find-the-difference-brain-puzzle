import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register service worker for offline gameplay (compatible with GitHub Pages relative base path)
try {
  registerSW({immediate: true});
} catch {
  // Gracefully skip if service worker registration is unavailable in restricted contexts
}

createRoot(document.getElementById('root')!).render(<App />);
