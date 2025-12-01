import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Usuário Fictício para Teste (ADMIN)
const TEST_ADMIN_USER = {
    id: 999,
    name: "Admin de Teste",
    username: "dev.admin",
    type: "ADMIN", // Garante acesso à página de Estoque/Venda
    commissionPercentage: 0.15
};

/**
 * Componente que protege rotas.
 * @param {string} requiredRole - Opcional. 'ADMIN' ou 'BARBEIRO'. Se não for passado, basta estar logado.
 * @param {object} children - O componente da página que será renderizado se a permissão for concedida.
 */
const ProtectedRoute = ({ requiredRole, children }) => {
  const { isAuthenticated, user, loading, signIn } = useAuth();
  const location = useLocation();

  // 1. Mostrar tela de carregamento
  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando...</div>;
  }
  
  // 2. BYPASS DE AUTENTICAÇÃO: Se não estiver logado, loga automaticamente o usuário de teste
  if (!isAuthenticated) {
      console.warn("Bypass de autenticação ativado! Injetando usuário ADMIN de teste.");
      // Simula o login e salva o usuário de teste no estado global
      signIn(TEST_ADMIN_USER, "TEST_TOKEN_ADMIN"); 
      // Redireciona para a rota desejada (evita renderizar a página antiga enquanto o estado atualiza)
      return <Navigate to={location.pathname} replace />;
  }
  
  // A partir daqui, o usuário está logado (ou é o usuário de teste).
  
  // 3. Verificar permissão (Role-Based Access Control)
  if (requiredRole && user?.type !== requiredRole) {
    // Redireciona para Home se o usuário logado não tiver o papel necessário
    console.warn(`Acesso negado. Usuário ${user.type} tentou acessar rota restrita a ${requiredRole}`);
    return <Navigate to="/home" replace />;
  }

  // 4. Permissão concedida
  return children;
};

export default ProtectedRoute;