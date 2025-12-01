import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // Estado para evitar duplo clique
  
  const navigate = useNavigate();
  // Pegamos a função signIn do contexto que criamos
  const { isAuthenticated, signIn } = useAuth();
  
  // Se o usuário já estiver logado, manda pra home
  if (isAuthenticated) {
    navigate('/home');
    return null; 
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      // Chama a função real de login do AuthContext
      // Ela vai bater no /auth/login, pegar o token e buscar os dados do usuário
      await signIn(username, password);
      
      // Se der certo, redireciona para o Dashboard/Home
      navigate('/home');
    } catch (err) {
      // Se der errado (senha incorreta ou erro no servidor), exibe a mensagem
      setError(err.message || 'Falha no login. Verifique usuário e senha.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <h1>Acesso Barbeiros / Admins</h1>
      
      <form onSubmit={handleSubmit} style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: 'white', maxWidth: '400px', width: '90%' }}>
        
        <input 
          type="text" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          placeholder="Nome de Usuário (ex: don.victor)" 
          required
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
        />
        
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="Senha" 
          required
          style={{ width: '100%', padding: '10px', marginBottom: '15px', boxSizing: 'border-box' }}
        />

        {error && (
          <div style={{ color: '#721c24', backgroundColor: '#f8d7da', border: '1px solid #f5c6cb', padding: '10px', marginBottom: '15px', borderRadius: '4px', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {/* Botão de Login Ativado */}
        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            width: '100%', 
            padding: '10px', 
            backgroundColor: isSubmitting ? '#6c757d' : '#28a745', // Cinza se carregando, Verde se livre
            color: 'white', 
            border: 'none', 
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            borderRadius: '4px'
          }}
        >
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
        
        <div style={{ marginTop: '15px', textAlign: 'center', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <p style={{ fontSize: '0.9em', color: '#666', marginBottom: '10px' }}>Não tem conta?</p>
          <button 
            type="button" 
            onClick={() => navigate('/register')} 
            style={{ 
              width: '100%', 
              padding: '8px', 
              backgroundColor: '#0056b3', 
              color: 'white', 
              border: 'none', 
              cursor: 'pointer',
              borderRadius: '4px'
            }}
          >
            Registrar Novo Usuário
          </button>
        </div>

      </form>
    </div>
  );
}

export default LoginPage;