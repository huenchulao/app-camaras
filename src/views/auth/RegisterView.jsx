import React, { useState } from 'react';
import { Shield, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { BACKGROUND_LIGHT, ACCENT_COLOR, TEXT_LIGHT, GRAY_TEXT, BACKGROUND_DARK } from '../../utils/constants';

const RegisterView = ({ onRegister, onNavigate }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }
        setLoading(true);
        // Simulate API
        setTimeout(() => {
            onRegister(name);
        }, 1500);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6" style={{ backgroundColor: BACKGROUND_LIGHT }}>
            <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl animate-fadeInDown" style={{ backgroundColor: BACKGROUND_DARK }}>

                <button
                    onClick={() => onNavigate('login')}
                    className="mb-6 flex items-center text-sm hover:text-white transition-colors"
                    style={{ color: GRAY_TEXT }}
                >
                    <ArrowLeft size={16} className="mr-1" /> Volver al Login
                </button>

                <div className="flex flex-col items-center mb-8">
                    <Shield size={40} color={ACCENT_COLOR} className="mb-4" />
                    <h1 className="text-2xl font-bold" style={{ color: TEXT_LIGHT }}>Crear Cuenta</h1>
                    <p className="text-sm mt-2 text-center" style={{ color: GRAY_TEXT }}>Únete a Infobl@ck para proteger lo que más importa.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="text"
                            placeholder="Nombre Completo"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                            required
                        />
                    </div>

                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="email"
                            placeholder="Correo Electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                            required
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                            required
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="password"
                            placeholder="Confirmar Contraseña"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl font-bold text-black transition-transform active:scale-95 disabled:opacity-70 mt-4"
                        style={{ backgroundColor: ACCENT_COLOR }}
                    >
                        {loading ? 'Creando cuenta...' : 'Registrarse'}
                    </button>
                </form>

                <p className="mt-8 text-center text-sm" style={{ color: GRAY_TEXT }}>
                    ¿Ya tienes cuenta?{' '}
                    <button
                        onClick={() => onNavigate('login')}
                        className="font-bold hover:underline"
                        style={{ color: ACCENT_COLOR }}
                    >
                        Inicia Sesión
                    </button>
                </p>

            </div>
        </div>
    );
};

export default RegisterView;
