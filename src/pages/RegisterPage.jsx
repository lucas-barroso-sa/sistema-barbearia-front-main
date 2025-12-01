// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { login } from '../services/api'; // Usaremos 'api.post' diretamente aqui
import { useAuth } from '../context/AuthContext'; 

function RegisterPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  
  // Estado para capturar todos os campos necessários pelo UserInsertDTO
  const [form, setForm] = useState({
    name: '',
    username: '',
    password: '',
    phone: '',
    email: '',
    type: 'BARBEIRO', // Valor padrão
    commissionPercentage: 0.0, // Valor padrão
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validação básica dos campos
    if (!form.username || !form.password || !form.name || !form.email) {
      setError('Preencha nome, usuário, senha e email.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 1. Chamada para a rota de inserção: POST /users
      const response = await api.post('/users', {
        name: form.name,
        username: form.username,
        password: form.password,
        phone: form.phone || '85900000000', // Usar valor padrão se vazio
        email: form.email,
        type: form.type.toUpperCase(), // Garantir que está em maiúsculas
        commissionPercentage: parseFloat(form.commissionPercentage), 
      });

      const userData = response.data;
      const fakeToken = userData.id; 

      // 2. "Loga" o usuário recém-criado
      signIn(userData, fakeToken); 
      
      // 3. Redireciona para a Home
      navigate('/home'); 

    } catch (err) {
      console.error(err);
      const serverMessage = err.response?.data?.message || 'Erro de conexão/validação.';
      setError(`Falha no Registro: ${serverMessage}. O usuário pode já existir.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <h1>Novo Cadastro de Barbeiro/Admin</h1>
      <form onSubmit={handleSubmit} style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: 'white', maxWidth: '400px', width: '90%' }}>
        
        {/* CAMPOS OBRIGATÓRIOS */}
        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Nome Completo *" required style={{ width: '100%', padding: '8px', marginBottom: '10px' }}/>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email *" required style={{ width: '100%', padding: '8px', marginBottom: '10px' }}/>
        <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Nome de Usuário (Login) *" required style={{ width: '100%', padding: '8px', marginBottom: '10px' }}/>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Senha *" required style={{ width: '100%', padding: '8px', marginBottom: '10px' }}/>
        
        {/* CAMPOS OPCIONAIS/ESPECÍFICOS */}
        <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Telefone (Opcional)" style={{ width: '100%', padding: '8px', marginBottom: '10px' }}/>
        
        <label style={{ display: 'block', marginTop: '10px' }}>Tipo de Usuário:</label>
        <select name="type" value={form.type} onChange={handleChange} style={{ width: '100%', padding: '8px', marginBottom: '10px' }}>
          <option value="BARBEIRO">BARBEIRO</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        
        <label>Comissão (%):</label>
        <input type="number" name="commissionPercentage" step="0.01" value={form.commissionPercentage} onChange={handleChange} style={{ width: '100%', padding: '8px', marginBottom: '15px' }}/>


        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

        <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: '10px', backgroundColor: isSubmitting ? '#555' : 'darkgreen', color: 'white', border: 'none', cursor: 'pointer' }}>
          {isSubmitting ? 'Registrando...' : 'Finalizar Registro'}
        </button>
        
        <button type="button" onClick={() => navigate('/login')} style={{ width: '100%', padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' }}>
          Já tenho conta (Login)
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;