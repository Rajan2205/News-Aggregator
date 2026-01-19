/**
 * React App Entry Point
 * Initializes i18n and renders the App component
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n/i18n';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
