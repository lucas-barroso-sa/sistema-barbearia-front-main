import React, { createContext, useState, useContext, useEffect } from 'react';
import api, { login as apiLogin, fetchUsers } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Ao iniciar, tenta recuperar os dados do localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedToken && storedUser) {
      setUser(JSON.parse(storedUser));
      api.defaults.headers.Authorization = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  // --- FUNÇÃO DE LOGIN (Com "Workaround" para pegar dados do usuário) ---
  const signIn = async (username, password) => {
    try {
      // 1. Faz o login e pega o token
      const data = await apiLogin(username, password);
      const token = data.token;

      // Salva o token temporariamente para fazer a próxima requisição
      localStorage.setItem('token', token);
      api.defaults.headers.Authorization = `Bearer ${token}`;

      // 2. BUSCA OS DADOS DO USUÁRIO
      // Como o /auth/login só retorna token, vamos buscar a lista de users
      // e filtrar pelo username para saber quem logou (ID, Tipo, etc)
      const allUsers = await fetchUsers();
      const loggedUser = allUsers.find(u => u.username === username);

      if (!loggedUser) {
        throw new Error("Usuário logado não encontrado na base de dados.");
      }

      // 3. Salva o usuário completo no estado e localStorage
      setUser(loggedUser);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      
      return true; // Sucesso

    } catch (error) {
      console.error("Erro no fluxo de login:", error);
      signOut(); // Limpa tudo se der erro
      throw error;
    }
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    api.defaults.headers.Authorization = null;
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    // Verifica o tipo baseado no Enum do Back-end (ADMIN, BARBER)
    isAdmin: user?.type === 'ADMIN' || user?.userType === 'ADMIN', 
    isBarber: user?.type === 'BARBER' || user?.userType === 'BARBEIRO',
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};