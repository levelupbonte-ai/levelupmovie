import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { NotFound } from './components/NotFound';

const rawPath = (() => {
  try {
    return decodeURIComponent(window.location.pathname);
  } catch {
    return window.location.pathname;
  }
})();
const path = (rawPath.replace(/\/+$/, '') || '/').toLowerCase();
const known = ['/', '/index.html'].includes(path);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {known ? <App /> : <NotFound name='LevelMovie' source='levelmovie.levelup-ecosystem.com' bg='#060608' fg='#ffffff' accent='#c084fc' accentText='#060608' />}
  </React.StrictMode>
);
