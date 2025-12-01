// src/pages/ProfilePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { updateUser } from '../services/api'; 

function ProfilePage() {
  const navigate = useNavigate();
  const { user, signIn, signOut } = useAuth(); // Pegamos o usuário atual e a função de login/saída
  
  // Inicializamos o estado do formulário com os dados atuais do usuário
  const [form, setForm] = useState({
    name: user?.name || '',
    username: user?.username || '',
    password: '', // Senha sempre vazia por segurança
    commissionPercentage: user?.commissionPercentage || 0.0,
    type: user?.type || 'BARBEIRO'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setSuccess('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // O payload deve incluir todos os campos necessários pelo seu UserInsertDTO, 
    // mesmo que eles não tenham sido alterados.
    const payload = {
      name: form.name,
      username: form.username,
      password: form.password, // Enviar a nova senha ou deixá-la em branco, dependendo da regra do seu backend
      type: form.type, // Manter o tipo atual (Admin ou Barbeiro)
      commissionPercentage: parseFloat(form.commissionPercentage) || 0.0
    };
    
    // ATENÇÃO: Se o campo 'password' não for preenchido, seu backend deve ignorar a atualização
    // da senha. Se o backend exigir a senha, esta lógica precisa ser ajustada.

    try {
      // 1. Envia a atualização
      const updatedUser = await updateUser(user.id, payload);
      
      // 2. Atualiza o estado global e o localStorage com os novos dados
      signIn(updatedUser, user.token); 

      setSuccess('Perfil atualizado com sucesso!');
      setForm(prev => ({ ...prev, password: '' })); // Limpa o campo da senha
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Funções de logout
  const handleSignOut = () => {
      signOut();
      navigate('/login');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <h2>Seu Perfil ⚙️</h2>
        <button onClick={() => navigate('/home')} style={{ padding: '10px', backgroundColor: '#555', color: 'white', border: 'none', cursor: 'pointer' }}>
          ← Voltar para Home
        </button>
      </header>

      {error && <p style={{ color: 'red', border: '1px solid red', padding: '10px' }}>Erro: {error}</p>}
      {success && <p style={{ color: 'green', border: '1px solid green', padding: '10px' }}>Sucesso: {success}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Campo 1: Nome */}
        <label>Nome Completo:</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required disabled={loading} style={{ padding: '10px' }}/>

        {/* Campo 2: Username (Pode ser usado para login) */}
        <label>Nome de Usuário (Login):</label>
        <input type="text" name="username" value={form.username} onChange={handleChange} required disabled={loading} style={{ padding: '10px' }}/>

        {/* Campo 3: Senha (Apenas se o usuário quiser alterar) */}
        <label>Nova Senha (Deixe em branco para não alterar):</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} disabled={loading} style={{ padding: '10px' }}/>

        {/* Campo 4: Comissão (Apenas Admin deve poder ver/editar, mas mostramos para o Barbeiro) */}
        {user?.type === 'ADMIN' ? (
            <>
                <label>Comissão (%):</label>
                <input type="number" name="commissionPercentage" step="0.01" value={form.commissionPercentage} onChange={handleChange} required disabled={loading} style={{ padding: '10px' }}/>
            </>
        ) : (
             <p>Comissão: {user?.commissionPercentage * 100}%</p>
        )}

        <button type="submit" disabled={loading} style={{ padding: '15px', backgroundColor: loading ? '#aaa' : '#333', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1.1em' }}>
          {loading ? 'Salvando...' : 'Salvar Alterações'}
        </button>
        
        <button type="button" onClick={handleSignOut} style={{ padding: '15px', backgroundColor: 'darkred', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1.1em', marginTop: '10px' }}>
          Sair do Sistema
        </button>
      </form>
    </div>
  );
}

export default ProfilePage;