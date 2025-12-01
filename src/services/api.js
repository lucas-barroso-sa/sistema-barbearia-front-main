import axios from 'axios';

// Define a URL base para o Spring Boot
const api = axios.create({
  baseURL: 'http://localhost:8080', 
});

// Interceptor: Adiciona o Token JWT em toda requisição se ele existir
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; 
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// --- FUNÇÕES DE AUTENTICAÇÃO ---

export const login = async (username, password) => {
  try {
    const response = await api.post('/auth/login', { 
        login: username, 
        password: password
    });
    return response.data; 
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'Falha no login.';
    throw new Error(errorMessage);
  }
};

// --- FUNÇÕES DE USUÁRIO ---

export const fetchUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao buscar usuários.');
  }
};

/**
 * Atualiza os dados do usuário.
 * (Esta era a função que estava faltando!)
 */
export const updateUser = async (userId, userData) => {
  try {
    // Endpoint: PUT /users/{id}
    const response = await api.put(`/users/${userId}`, userData);
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao atualizar perfil.');
  }
};

// --- FUNÇÕES DE AGENDAMENTO ---

export const fetchAppointments = async (date) => {
  try {
    // Se tiver data, manda na query string ?date=...
    const url = date ? `/appointments?date=${date}` : '/appointments';
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    throw new Error('Erro ao buscar agendamentos.');
  }
};

export const createAppointment = async (appointmentData) => {
  try {
    const response = await api.post('/appointments', appointmentData);
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao criar agendamento.');
  }
};

// --- FUNÇÕES DE SERVIÇO (CATÁLOGO) ---

export const fetchServices = async () => {
  try {
    const response = await api.get('/services'); 
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao buscar serviços.');
  }
};

// --- FUNÇÕES DE ESTOQUE/ITENS ---

export const fetchItems = async () => {
  try {
    const response = await api.get('/items');
    return response.data;
  } catch (error) {
    throw new Error('Erro ao buscar itens.');
  }
};

export const createItem = async (itemData) => {
  try {
    const response = await api.post('/items', itemData);
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao criar item.');
  }
};

export const updateItem = async (itemId, itemData) => {
  try {
    const response = await api.put(`/items/${itemId}`, itemData);
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao atualizar item.');
  }
};

// --- FUNÇÕES DE VENDA ---

export const createSale = async (saleData) => {
  try {
    const response = await api.post('/sales', saleData);
    return response.data; 
  } catch (error) {
    throw new Error('Erro ao registrar venda.');
  }
};

export default api;