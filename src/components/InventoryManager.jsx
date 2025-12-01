// src/components/InventoryManager.jsx
import React, { useEffect, useState } from 'react';
import { fetchItems, createItem, updateItem } from '../services/api';

const initialItemState = {
  name: '',
  description: '',
  price: 0,
  quantity: 0,
  minimalQuantity: 0,
  type: 'VENDA' 
};

function InventoryManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(initialItemState);
  const [isEditing, setIsEditing] = useState(null); // ID do item que está sendo editado

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = (item) => {
    setIsEditing(item.id);
    setForm(item); // Carrega os dados do item no formulário
  };
  
  const handleCancelEdit = () => {
    setIsEditing(null);
    setForm(initialItemState);
    setError(null);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Converte strings para tipos numéricos (como esperado pelo Item JSON)
    const payload = {
        ...form,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity),
        minimalQuantity: parseInt(form.minimalQuantity),
    }

    try {
      if (isEditing) {
        // Atualiza (PUT /item/updateById)
        await updateItem(isEditing, payload);
        alert('Item atualizado com sucesso!');
      } else {
        // Cria (POST /item/insert)
        await createItem(payload);
        alert('Item criado com sucesso!');
      }
      
      setForm(initialItemState);
      setIsEditing(null);
      loadItems(); // Recarrega a lista
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Cadastrar / Editar Item</h3>
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        
        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Nome do Produto/Serviço" required style={{ padding: '8px' }}/>
        <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Preço" step="0.01" required style={{ padding: '8px' }}/>
        
        <input type="number" name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantidade em Estoque" required style={{ padding: '8px' }}/>
        <input type="number" name="minimalQuantity" value={form.minimalQuantity} onChange={handleChange} placeholder="Estoque Mínimo" required style={{ padding: '8px' }}/>

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Descrição" style={{ gridColumn: '1 / 3', padding: '8px' }}></textarea>
        
        <select name="type" value={form.type} onChange={handleChange} style={{ padding: '8px' }}>
            <option value="VENDA">Tipo: VENDA</option>
            <option value="CONSUMO">Tipo: CONSUMO (Interno)</option>
        </select>
        
        <div style={{ gridColumn: '1 / 3', display: 'flex', gap: '10px' }}>
          <button type="submit" disabled={loading} style={{ flexGrow: 1, padding: '10px', backgroundColor: isEditing ? 'orange' : 'darkgreen', color: 'white', border: 'none' }}>
            {loading ? 'Salvando...' : isEditing ? 'Salvar Edição' : 'Criar Novo Item'}
          </button>
          {isEditing && (
             <button type="button" onClick={handleCancelEdit} style={{ padding: '10px', backgroundColor: 'darkred', color: 'white', border: 'none' }}>
                Cancelar
            </button>
          )}
        </div>
        {error && <p style={{ color: 'red', gridColumn: '1 / 3' }}>{error}</p>}
      </form>

      {/* Tabela de Itens (Visualização) */}
      <h3>Estoque Atual ({items.length} itens)</h3>
      {loading && items.length === 0 ? <p>Carregando estoque...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#eee' }}>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Nome</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Preço</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Qtd</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Mínimo</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} style={{ backgroundColor: item.quantity <= item.minimalQuantity ? '#ffdddd' : 'white' }}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.name}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>R$ {item.price.toFixed(2)}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px', fontWeight: item.quantity <= item.minimalQuantity ? 'bold' : 'normal' }}>{item.quantity}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.minimalQuantity}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                  <button onClick={() => handleEdit(item)} style={{ padding: '5px 10px', backgroundColor: '#333', color: 'white' }}>
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default InventoryManager;