import React, { useState } from 'react';
import { useAccount } from '../context/usersContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const { handleRegister, loading } = useAccount();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirm_password: '',
        display_name: '',
        first_name: '',
        last_name: '',
        birth_date: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirm_password) {
            alert("Las contraseñas no coinciden");
            return;
        }

        try {
            await handleRegister(formData);
            navigate('/comunity');
        } catch (error) {
            console.error("Error al registrar:", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
            <div className="w-full max-w-md bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-700">
                <h2 className="text-3xl font-bold text-white text-center mb-8">Crear Cuenta</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Fila: Nombre y Apellido */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Nombre</label>
                            <input
                                name="first_name"
                                type="text"
                                required
                                onChange={handleChange}
                                className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Apellido</label>
                            <input
                                name="last_name"
                                type="text"
                                required
                                onChange={handleChange}
                                className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Alias / Display Name */}
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Alias (Cómo te verán otros)</label>
                        <input
                            name="display_name"
                            type="text"
                            required
                            onChange={handleChange}
                            className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Correo Electrónico</label>
                        <input
                            name="email"
                            type="email"
                            required
                            onChange={handleChange}
                            className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    {/* Fecha de Nacimiento */}
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Fecha de Nacimiento</label>
                        <input
                            name="birth_date"
                            type="date"
                            required
                            onChange={handleChange}
                            className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    {/* Contraseñas */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Contraseña</label>
                            <input
                                name="password"
                                type="password"
                                required
                                onChange={handleChange}
                                className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-400 text-xs ml-1 uppercase font-semibold">Confirmar</label>
                            <input
                                name="confirm_password"
                                type="password"
                                required
                                onChange={handleChange}
                                className="bg-gray-700 border border-gray-600 rounded-xl p-3 text-white focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl mt-6 transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? 'Procesando...' : 'Crear Cuenta Gratis'}
                    </button>
                </form>

                <p className="text-gray-500 text-center mt-6 text-sm">
                    ¿Ya tienes cuenta? <span className="text-blue-400 cursor-pointer hover:underline" onClick={() => navigate('/login')}>Inicia sesión</span>
                </p>
            </div>
        </div>
    );
}