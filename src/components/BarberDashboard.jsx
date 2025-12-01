// src/components/BarberDashboard.jsx (IMPLEMENTADO)
import React, { useEffect, useState } from 'react';
import { fetchAppointments } from '../services/api';

const BarberDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        // Busca agendamentos para a data atual
        const data = await fetchAppointments(); 
        
        // **TO DO:** FILTRAR AQUI, se o backend não filtrar pelo ID do Barbeiro logado:
        // const filteredData = data.filter(appt => appt.barberId === user.id); 
        // setAppointments(filteredData);
        
        setAppointments(data); // Usando todos os agendamentos se o backend já filtrou ou se o barbeiro precisar ver todos
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadAppointments();
  }, []);

  if (loading) return <p>Carregando Agendamentos do dia...</p>;
  if (error) return <p style={{ color: 'red' }}>Erro ao carregar agendamentos: {error}</p>;

  return (
    <div>
      <h3>📅 Agendamentos de Hoje ({new Date().toLocaleDateString('pt-BR')})</h3>
      {appointments.length === 0 ? (
        <p>🎉 Nenhum agendamento para hoje! Aproveite.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {appointments.map((appt) => (
            <li key={appt.id || appt.dateTime + appt.customerName} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px', borderRadius: '4px' }}>
              <strong style={{ fontSize: '1.1em' }}>{new Date(appt.dateTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</strong> - {appt.customerName} ({appt.customerPhone})
              <br />
              Serviços: {appt.items.map(item => item.serviceId).join(', ')}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BarberDashboard;