import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, isAdmin, signOut } = useAuth();
    const navigate = useNavigate();

    // Estilos básicos para o menu lateral
    const sidebarStyle = {
        width: '200px',
        height: '100vh',
        backgroundColor: '#333',
        color: 'white',
        paddingTop: '20px',
        position: 'fixed',
        top: 0,
        left: 0,
        boxShadow: '2px 0 5px rgba(0,0,0,0.5)',
        zIndex: 100
    };

    // Estilos para links (usando NavLink para identificar a rota ativa)
    const linkStyle = {
        display: 'block',
        padding: '10px 20px',
        textDecoration: 'none',
        color: 'white',
        borderLeft: '4px solid transparent',
        transition: 'background-color 0.3s'
    };
    
    // Função para aplicar o estilo ativo
    const getLinkStyle = ({ isActive }) => ({
        ...linkStyle,
        backgroundColor: isActive ? '#555' : linkStyle.backgroundColor,
        borderLeftColor: isActive ? '#f90' : 'transparent', 
        fontWeight: isActive ? 'bold' : 'normal',
    });

    const handleSignOut = () => {
        signOut();
        navigate('/login');
    };

    return (
        <div style={sidebarStyle}>
            <h3 style={{ textAlign: 'center', marginBottom: '10px', color: '#f90' }}>✂️ CorteFácil</h3>
            <p style={{ textAlign: 'center', fontSize: '0.8em', marginBottom: '20px', color: '#ccc' }}>
                {user?.name} ({user?.type})
            </p>
            
            <nav>
                <NavLink to="/home" style={getLinkStyle}>
                    🏠 Home/Dashboard
                </NavLink>

                <NavLink to="/schedule" style={getLinkStyle}>
                    🗓️ Agendamentos
                </NavLink>
                
                {/* Acesso apenas para Admin */}
                {isAdmin && (
                    <NavLink to="/sales-stock" style={getLinkStyle}>
                        💰 Venda / Estoque
                    </NavLink>
                )}

                <NavLink to="/profile" style={getLinkStyle}>
                    ⚙️ Meu Perfil
                </NavLink>

                <div 
                    onClick={handleSignOut} 
                    style={{ ...linkStyle, cursor: 'pointer', marginTop: '30px', backgroundColor: 'darkred' }}
                >
                    🚪 Sair
                </div>
            </nav>
        </div>
    );
};

export default Sidebar;