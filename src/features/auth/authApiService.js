import { api } from '@/lib/api';

export const login = async (login, password) => {
    try {
        const response = await api.post('/login', {
            login,
            password,
        });

        const { token } = response.data;

        if (token && typeof window !== 'undefined') {
            localStorage.setItem('authToken', token);
        }

        return response.data;

    } catch (error) {
        console.error("Falha no login:", error);

        throw new Error(error.response?.data?.message || "Erro ao tentar fazer login.");
    }
};

export const logout = () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken');
    }
};