import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    // Espaço em branco para o Sidebar não sobrepor o conteúdo
    const mainContentStyle = { 
        marginLeft: '200px', 
        flexGrow: 1, 
        padding: '20px', 
        minHeight: '100vh', 
        backgroundColor: '#f9f9f9'
    };
    
    return (
        <div style={{ display: 'flex' }}>
            {/* O menu lateral */}
            <Sidebar />
            
            {/* O conteúdo principal da página */}
            <main style={mainContentStyle}> 
                {children}
            </main>
        </div>
    );
};

export default Layout;