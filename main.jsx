// ===== Main Entry Point =====
// This is where the React app starts. It renders the root component
// and wraps it with all necessary Providers.
//
// Syllabus Concepts Used:
// - React App using Vite (Module-I)
// - Context API Provider (Module-IX/X): WatchlistProvider, AuthProvider
// - BrowserRouter (Module-VI): enables client-side routing
//
// Provider Hierarchy:
// BrowserRouter → AuthProvider → WatchlistProvider → App
// AuthProvider wraps everything so auth state is available app-wide.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WatchlistProvider } from './context/WatchlistContext';
import './index.css';
import App from './App.jsx';

// createRoot renders the app into the HTML element with id="root"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <WatchlistProvider>
          <App />
        </WatchlistProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
