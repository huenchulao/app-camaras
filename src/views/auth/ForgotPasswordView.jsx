import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { BACKGROUND_LIGHT, ACCENT_COLOR, TEXT_LIGHT, GRAY_TEXT, BACKGROUND_DARK } from '../../utils/constants';

const ForgotPasswordView = ({ onNavigate }) => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API
        setTimeout(() => {
            setSubmitted(true);
            setLoading(false);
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

                {submitted ? (
                    <div className="flex flex-col items-center text-center py-6">
                        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle size={32} color={ACCENT_COLOR} />
                        </div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: TEXT_LIGHT }}>¡Correo Enviado!</h2>
                        <p className="text-sm mb-6" style={{ color: GRAY_TEXT }}>
                            Hemos enviado instrucciones para restablecer tu contraseña a <strong>{email}</strong>.
                        </p>
                        <button
                            onClick={() => onNavigate('login')}
                            className="w-full py-3 rounded-xl font-bold text-black"
                            style={{ backgroundColor: ACCENT_COLOR }}
                        >
                            Volver al Inicio
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-col items-center mb-8">
                            <h1 className="text-2xl font-bold" style={{ color: TEXT_LIGHT }}>Recuperar Contraseña</h1>
                            <p className="text-sm mt-2 text-center" style={{ color: GRAY_TEXT }}>
                                Ingresa tu correo y te enviaremos un enlace de recuperación.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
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

                            <button
                                type="submit"
                                disabled={loading || !email}
                                className="w-full py-3 rounded-xl font-bold text-black transition-transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                                style={{ backgroundColor: ACCENT_COLOR }}
                            >
                                {loading ? 'Enviando...' : 'Enviar Enlace'}
                            </button>
                        </form>
                    </>
                )}

            </div>
        </div>
    );
};

export default ForgotPasswordView;
