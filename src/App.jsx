import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage'; 
import SchedulePage from './pages/SchedulePage';
import ProfilePage from './pages/ProfilePage';
import SalesStockPage from './pages/SalesStockPage'; 
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* 1. ROTAS PÚBLICAS */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* --- ALTERAÇÃO AQUI --- */}
        {/* Mude de "/home" para "/login" para forçar a entrada pela tela de login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 2. ROTAS PROTEGIDAS */}
        <Route 
          path="/home" 
          element={
            <ProtectedRoute>
              <Layout><HomePage /></Layout>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/schedule" 
          element={
            <ProtectedRoute>
              <Layout><SchedulePage /></Layout>
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Layout><ProfilePage /></Layout>
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/sales-stock" 
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <Layout><SalesStockPage /></Layout>
            </ProtectedRoute>
          } 
        />

        {/* --- ALTERAÇÃO AQUI (OPCIONAL) --- */}
        {/* Se digitar rota errada, manda pro login também */}
        <Route path="*" element={<Navigate to="/login" replace />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;