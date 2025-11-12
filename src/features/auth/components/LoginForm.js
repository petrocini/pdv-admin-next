"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '../authApiService';


export function LoginForm() {
    const router = useRouter();

    const [loginInput, setLoginInput] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await login(loginInput, password);
            router.push('/dashboard');
        } catch (err) {
            setError(err.message || "Ocorreu um erro ao tentar fazer login.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-churro-bg font-sans text-gray-900">
            <div className="w-full max-w-md p-8 sm:p-10 bg-white rounded-xl shadow-2xl space-y-6">
                <div className="flex justify-center">
                    <svg className="w-16 h-16 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h2.64m-13.5 0H2.36m9.75 0H18m0 0h2.64m-13.5 0H2.36m9.75 0H18m0 0h2.64M6.63 8.25c.27-.27.27-.71 0-.97l-.07-.07a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 0 0 0-1.06l-1.06-1.06a.75.75 0 0 1 0-1.06l.07-.07c.27-.27.27-.71 0-.97l-.07-.07a.75.75 0 0 0-1.06 0l-1.06 1.06a.75.75 0 0 1-1.06 0L3.39 3.39a.75.75 0 0 0-1.06 0l-.07.07c-.27.27-.27.71 0 .97l.07.07a.75.75 0 0 1 0 1.06L1.27 6.53a.75.75 0 0 0 0 1.06l1.06 1.06a.75.75 0 0 1 0 1.06l-.07.07c-.27.27-.27.71 0 .97l.07.07a.75.75 0 0 0 1.06 0l1.06-1.06a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 0 1.06 0l.07-.07Z" />
                    </svg>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
                    Acessar o Painel
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {error && (
                        <div
                            role="alert"
                            aria-live="assertive"
                            className="p-3 bg-brand-accent/10 border border-brand-accent text-brand-accent rounded-lg text-sm font-medium"
                        >
                            {error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="loginInput" className="text-sm font-medium text-gray-700">
                            E-mail ou Telefone
                        </label>
                        <input
                            type="text"
                            id="loginInput"
                            name="loginInput"
                            placeholder="Digite seu e-mail ou telefone"
                            required
                            value={loginInput}
                            onChange={(e) => setLoginInput(e.target.value)}
                            disabled={loading}
                            className={`mt-1 block w-full px-4 py-3 bg-gray-50 border rounded-lg shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary
                       transition-shadow duration-200
                       ${error ? 'border-brand-accent' : 'border-gray-300'}
                       ${loading ? 'opacity-50' : ''}`}
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-gray-700">
                            Senha
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="........"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            className={`mt-1 block w-full px-4 py-3 bg-gray-50 border rounded-lg shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary
                       transition-shadow duration-200
                       ${error ? 'border-brand-accent' : 'border-gray-300'}
                       ${loading ? 'opacity-50' : ''}`}
                        />
                    </div>

                    <div className="text-right">
                        <button
                            type="button"
                            onClick={() => router.push('/forgot-password')}
                            className="text-sm font-medium text-brand-secondary hover:text-brand-primary hover:underline transition-colors"
                        >
                            Esqueceu sua senha?
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        aria-busy={loading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm \
                       font-semibold text-white bg-brand-primary \
                       hover:bg-brand-primary/90 \
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary\
                       transition-all duration-300 ease-in-out\
                       disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}