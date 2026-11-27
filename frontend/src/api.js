import axios from 'axios';

// Backend manzili (portni o'zgartirgan bo'lsangiz, shu yerda ham o'zgartiring)
const api = axios.create({ baseURL: 'http://localhost:7777' });

// Har so'rovga tokenni avtomatik qo'shadi
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Xato matnini oddiy ko'rinishga keltiradi
export function getError(error) {
    if (!error.response) return "Serverga ulanib bo'lmadi. Backend ishlayaptimi?";
    const data = error.response.data;
    return typeof data === 'string' ? data : data.message || 'Xatolik yuz berdi';
}

export default api;
