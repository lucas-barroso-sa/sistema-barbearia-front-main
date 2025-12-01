// src/pages/SalesStockPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InventoryManager from '../components/InventoryManager'; 
import SaleRegister from '../components/SaleRegister';       

function SalesStockPage() {
  const navigate = useNavigate();
  // Estado para alternar entre as abas
  const [activeTab, setActiveTab] = useState('inventory'); 

  const getTabStyle = (tabName) => ({
    padding: '10px 20px',
    cursor: 'pointer',
    borderBottom: activeTab === tabName ? '3px solid #333' : '1px solid #ccc',
    backgroundColor: activeTab === tabName ? '#f0f0f0' : 'white',
    fontWeight: activeTab === tabName ? 'bold' : 'normal',
  });

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
        <h2>Vendas e Estoque (ADMIN) 📈</h2>
        <button onClick={() => navigate('/home')} style={{ padding: '10px', backgroundColor: '#555', color: 'white', border: 'none', cursor: 'pointer' }}>
          ← Voltar para Home
        </button>
      </header>

      {/* Navegação por Abas */}
      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <div style={getTabStyle('inventory')} onClick={() => setActiveTab('inventory')}>
          Gerenciamento de Estoque
        </div>
        <div style={getTabStyle('sales')} onClick={() => setActiveTab('sales')}>
          Registrar Venda
        </div>
      </div>

      {/* Conteúdo da Aba */}
      <div style={{ border: '1px solid #ccc', padding: '20px', backgroundColor: 'white' }}>
        {activeTab === 'inventory' && <InventoryManager />}
        {activeTab === 'sales' && <SaleRegister />}
      </div>

    </div>
  );
}

export default SalesStockPage;