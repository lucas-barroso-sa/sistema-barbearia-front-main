// src/main.jsx (Onde o React é renderizado)
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { AuthProvider } from './context/AuthContext'; // Importar o AuthProvider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider> {/* ENVOLVEMOS O APP AQUI */}
      <App />
    </AuthProvider>
  </React.StrictMode>,
);