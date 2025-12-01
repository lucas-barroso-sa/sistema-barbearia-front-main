import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { fetchServices, fetchUsers, createAppointment } from '../services/api'; 

function SchedulePage() {
  const navigate = useNavigate();
  
  // Estados para dados da API
  const [services, setServices] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estados para dados do formulário (com base no Agendamento JSON)
  const [form, setForm] = useState({
    dateTime: '',
    barberId: '',
    customerId: null, // Sempre null, conforme o JSON
    customerName: '',
    customerPhone: '',
    items: [], // [{ serviceId: 1 }]
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 1. Carregar Serviços e Barbeiros ao montar o componente
  useEffect(() => {
    const loadData = async () => {
      try {
        const [servicesData, usersData] = await Promise.all([
          fetchServices(),
          fetchUsers()
        ]);
        
        // Filtra apenas usuários que são Barbeiros
        const barberList = usersData.filter(user => user.type === 'BARBEIRO'); 
        
        setServices(servicesData);
        setBarbers(barberList);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 2. Manipular mudanças no formulário
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    // Limpa a mensagem de sucesso ao digitar
    setSuccess('');
  };
  
  // 3. Manipular seleção de serviços
  const handleServiceChange = (serviceId) => {
    const isSelected = form.items.some(item => item.serviceId === serviceId);

    if (isSelected) {
      // Remove o serviço
      setForm({
        ...form,
        items: form.items.filter(item => item.serviceId !== serviceId)
      });
    } else {
      // Adiciona o serviço
      setForm({
        ...form,
        items: [...form.items, { serviceId }]
      });
    }
  };

  // 4. Submeter o formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.dateTime || !form.barberId || !form.customerName || form.items.length === 0) {
        setError('Preencha todos os campos obrigatórios (Data, Barbeiro, Cliente e pelo menos um Serviço).');
        return;
    }
    
    // ATENÇÃO: Formata a data e hora para o padrão ISO 8601 (YYYY-MM-DDTHH:MM:SS) 
    // O input type="datetime-local" já fornece no formato YYYY-MM-DDTHH:MM

    const appointmentPayload = {
        ...form,
        customerId: null, 
    };

    try {
      setLoading(true);
      await createAppointment(appointmentPayload);
      setSuccess('Agendamento criado com sucesso!');
      
      // Resetar o formulário após o sucesso
      setForm({
        dateTime: '',
        barberId: '',
        customerName: '',
        customerPhone: '',
        items: [],
      });
      
    } catch (err) {
      // Ajusta a mensagem de erro para o usuário
      const serverMessage = err.message || 'Erro de conexão ou validação no servidor.';
      setError(`Falha ao agendar: ${serverMessage}`);
    } finally {
      setLoading(false);
    }
  };

  if (loading && services.length === 0) return <p style={{ padding: '20px' }}>Carregando dados de serviços e barbeiros...</p>;

  return (
    <div style={{ padding: '0px' }}>
        <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '15px', marginBottom: '20px' }}>
            <h2>Agendar Novo Corte/Serviço 🗓️</h2>
            <Link to="/home" style={{ color: '#007bff', textDecoration: 'none', fontSize: '0.9em' }}>← Voltar para Dashboard</Link>
        </header>

      {error && <p style={{ color: 'red', border: '1px solid red', padding: '10px' }}>Erro: {error}</p>}
      {success && <p style={{ color: 'green', border: '1px solid green', padding: '10px' }}>Sucesso: {success}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', border: '1px solid #ccc', padding: '20px', borderRadius: '5px', backgroundColor: '#fff' }}>
        
        {/* Coluna 1: Cliente e Horário */}
        <div>
          <h3>Detalhes do Cliente e Horário</h3>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nome do Cliente:</label>
          <input type="text" name="customerName" value={form.customerName} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '4px' }}/>

          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Telefone do Cliente (Ex: 85999995555):</label>
          <input type="tel" name="customerPhone" value={form.customerPhone} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '4px' }}/>

          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Data e Hora:</label>
          <input type="datetime-local" name="dateTime" value={form.dateTime} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '4px' }}/>

          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Barbeiro:</label>
          <select name="barberId" value={form.barberId} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <option value="">Selecione um Barbeiro</option>
            {barbers.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        {/* Coluna 2: Serviços */}
        <div>
          <h3>Serviços Disponíveis ({services.length})</h3>
          <p>Selecione os serviços que serão realizados:</p>
          <div style={{ maxHeight: '380px', overflowY: 'auto', border: '1px solid #ddd', padding: '15px', borderRadius: '4px', backgroundColor: '#f0f0f0' }}>
            {services.map(service => (
              <div key={service.id} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                <input 
                  type="checkbox" 
                  id={`service-${service.id}`}
                  checked={form.items.some(item => item.serviceId === service.id)}
                  onChange={() => handleServiceChange(service.id)}
                  style={{ marginRight: '10px', transform: 'scale(1.2)' }}
                />
                <label htmlFor={`service-${service.id}`}>
                  <strong>{service.name}</strong> (R$ {service.price.toFixed(2)})
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Botão de Submissão (ocupa as duas colunas) */}
        <button 
            type="submit" 
            disabled={loading} 
            style={{ 
                gridColumn: '1 / 3', 
                padding: '15px', 
                backgroundColor: loading ? '#aaa' : '#00a300', 
                color: 'white', 
                border: 'none', 
                cursor: 'pointer', 
                fontSize: '1.2em',
                borderRadius: '4px',
                marginTop: '10px'
            }}
        >
          {loading ? 'Agendando...' : 'Confirmar Agendamento'}
        </button>

      </form>
    </div>
  );
}

export default SchedulePage;