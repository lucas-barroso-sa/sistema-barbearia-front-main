// src/components/SaleRegister.jsx
import React, { useEffect, useState } from 'react';
import { fetchItems, createSale } from '../services/api';

function SaleRegister() {
  const [items, setItems] = useState([]); // Lista de itens do estoque
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saleItems, setSaleItems] = useState([]); // Itens selecionados para a venda: [{ itemId, quantity }]
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await fetchItems();
      // Filtra apenas itens do tipo VENDA
      setItems(data.filter(item => item.type === 'VENDA')); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (itemId, quantity) => {
    const qty = parseInt(quantity);
    if (qty <= 0 || isNaN(qty)) {
      // Remove o item se a quantidade for 0 ou inválida
      setSaleItems(saleItems.filter(item => item.itemId !== itemId));
    } else {
      const existingItem = saleItems.find(item => item.itemId === itemId);
      if (existingItem) {
        // Atualiza quantidade
        setSaleItems(saleItems.map(item =>
          item.itemId === itemId ? { ...item, quantity: qty } : item
        ));
      } else {
        // Adiciona novo item
        setSaleItems([...saleItems, { itemId, quantity: qty }]);
      }
    }
    setSuccess(null);
    setError(null);
  };
  
  // Calcula o total da venda
  const calculateTotal = () => {
      let total = 0;
      for (const saleItem of saleItems) {
          const stockItem = items.find(i => i.id === saleItem.itemId);
          if (stockItem) {
              total += stockItem.price * saleItem.quantity;
          }
      }
      return total;
  };
  
  const handleSubmitSale = async (e) => {
      e.preventDefault();
      setLoading(true);
      
      if (saleItems.length === 0) {
          setError('Selecione pelo menos um item para registrar a venda.');
          setLoading(false);
          return;
      }
      
      // Converte para o SaleDTO esperado (o JSON de Venda que você forneceu):
      const payload = {
          itemSaleDTOList: saleItems.map(item => ({
              id: item.itemId, // O backend espera o 'id' do Item e 'quantity'
              quantity: item.quantity
          }))
      };

      try {
          await createSale(payload);
          setSuccess(`Venda de R$ ${calculateTotal().toFixed(2)} registrada com sucesso!`);
          setSaleItems([]); // Limpa a seleção
          loadItems(); // Recarrega estoque (para refletir a redução)
      } catch (err) {
          setError(err.message);
      } finally {
          setLoading(false);
      }
  };

  if (loading && items.length === 0) return <p>Carregando itens para venda...</p>;
  if (error) return <p style={{ color: 'red' }}>Erro ao carregar itens: {error}</p>;

  return (
    <div>
      <h3>Registrar Venda de Produto</h3>
      
      <form onSubmit={handleSubmitSale}>
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr', gap: '10px', marginBottom: '15px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
            <strong style={{ padding: '8px' }}>Produto</strong>
            <strong style={{ padding: '8px', textAlign: 'center' }}>Preço Unitário</strong>
            <strong style={{ padding: '8px', textAlign: 'center' }}>Qtd. para Venda</strong>
        </div>

        {items.map(item => {
          const saleItem = saleItems.find(i => i.itemId === item.id);
          const currentQuantity = saleItem ? saleItem.quantity : 0;

          return (
            <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr', gap: '10px', marginBottom: '10px' }}>
              <div style={{ padding: '8px' }}>{item.name} (Estoque: {item.quantity})</div>
              <div style={{ padding: '8px', textAlign: 'center' }}>R$ {item.price.toFixed(2)}</div>
              <input 
                type="number" 
                min="0"
                max={item.quantity}
                value={currentQuantity}
                onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                style={{ padding: '8px', textAlign: 'center' }}
              />
            </div>
          );
        })}
        
        <h4 style={{ marginTop: '20px', borderTop: '2px solid #333', paddingTop: '10px' }}>
            Total da Venda: R$ {calculateTotal().toFixed(2)}
        </h4>

        {success && <p style={{ color: 'green' }}>{success}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <button type="submit" disabled={loading || saleItems.length === 0} style={{ padding: '15px', backgroundColor: loading ? '#aaa' : '#0056b3', color: 'white', border: 'none', cursor: 'pointer', marginTop: '15px' }}>
          {loading ? 'Registrando...' : 'Registrar Venda'}
        </button>
      </form>
    </div>
  );
}

export default SaleRegister;