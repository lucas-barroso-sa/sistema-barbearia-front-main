import React from 'react';
import { useAuth } from '../context/AuthContext';
import BarberDashboard from '../components/BarberDashboard'; 
import AdminDashboard from '../components/AdminDashboard';   
import { Link } from 'react-router-dom'; // Importar Link para navegação

const QuickLink = ({ to, label }) => (
  <Link 
    to={to} 
    style={{ 
      display: 'inline-block', 
      padding: '10px 20px', 
      marginRight: '10px', 
      backgroundColor: '#007bff', 
      color: 'white', 
      textDecoration: 'none', 
      borderRadius: '5px' 
    }}
  >
    {label}
  </Link>
);

function HomePage() {
  const { user, isAdmin, signOut } = useAuth();

  return (
    <div style={{ padding: '0px' }}> {/* O Layout já aplica o padding externo */}
      <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '15px', marginBottom: '20px' }}>
        <h2>Bem-vindo, {user?.name} ({user?.type})</h2>
        <div style={{ marginTop: '10px' }}>
            <QuickLink to="/schedule" label="📅 Novo Agendamento" />
            
            {isAdmin && (
                <QuickLink to="/sales-stock" label="💰 Gerenciar Vendas / Estoque" />
            )}
            
            <QuickLink to="/profile" label="⚙️ Meu Perfil" />
        </div>
      </header>

      {/* Renderização condicional baseada no tipo de usuário */}
      {isAdmin ? (
        <AdminDashboard />
      ) : (
        <BarberDashboard />
      )}
    </div>
  );
}

export default HomePage;