// src/components/AdminDashboard.jsx (IMPLEMENTADO)
import React, { useEffect, useState } from 'react';
import { fetchUsers } from '../services/api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  if (loading) return <p>Carregando lista de Barbeiros...</p>;
  if (error) return <p style={{ color: 'red' }}>Erro ao carregar usuários: {error}</p>;

  return (
    <div>
      <h3>👥 Gerenciamento de Usuários (Equipe)</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Nome</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Username</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Tipo</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Comissão</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.id}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.name}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.username}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                <span style={{ fontWeight: 'bold', color: user.type === 'ADMIN' ? 'darkblue' : 'green' }}>{user.type}</span>
              </td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.commissionPercentage ? (user.commissionPercentage * 100).toFixed(0) + '%' : 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;