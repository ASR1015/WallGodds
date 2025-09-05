import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Temporary alias routes to avoid 404 on case differences
const _aliasMap = {
  "/about": "/About",
  "/gallery": "/Gallery",
  "/upload": "/Upload",
};
try {
  const _p = window.location.pathname;
  if (_aliasMap[_p]) {
    window.history.replaceState(null, "", _aliasMap[_p]);
  }
} catch (_) {
  // no-op (SSR or non-browser context)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
