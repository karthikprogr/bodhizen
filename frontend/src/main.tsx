import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';
import App from './App';
import './styles.css';

// ── Axios interceptors ─────────────────────────────────────────────────────
// Attach the stored JWT as a Bearer token to every outgoing request.
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

// On 401 responses clear the token and redirect to login so the user
// is never silently stuck with an expired/invalid session.
// NOTE: These interceptors are registered outside the React component tree
// so the React Router navigate() hook is unavailable here. A full-page
// redirect via window.location.href is intentional – it also clears any
// in-memory React state that should not persist after session expiry.
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
