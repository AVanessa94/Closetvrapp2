// src/api/client.js
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

// ⚠️ Reemplaza con tu IP real. NO uses localhost.
const IP = '10.168.113.6'

const api = axios.create({
  baseURL: `http://${IP}:5000`,
  timeout: 10000,
})

// Agrega el token JWT automáticamente a cada petición
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Las funciones que usas en tus pantallas
export const login           = (email, password)         => api.post('/login', { email, password })
export const register        = (nombre, email, password) => api.post('/register', { nombre, email, password })
export const getPrendas      = ()                        => api.get('/prendas')
export const getCarrito      = ()                        => api.get('/carrito')
export const agregarCarrito  = (prenda_id)               => api.post('/carrito/agregar', { prenda_id, cantidad: 1 })
export const getFavoritos    = (userId)                  => api.get(`/favoritos/${userId}`)
export const agregarFavorito = (usuario_id, prenda_id)   => api.post('/favoritos/agregar', { usuario_id, prenda_id })