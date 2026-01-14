import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BACKGROUND_LIGHT, TEXT_DARK, BACKGROUND_DARK, GRAY_TEXT, ACCENT_COLOR, TEXT_LIGHT } from '../utils/constants';

const CameraDetail = ({ activeCamera, onBack }) => {
    if (!activeCamera) return null;

    return (
        <div className="relative flex flex-col min-h-screen" style={{ backgroundColor: BACKGROUND_LIGHT }}>
            {/* Top Header */}
            <div className="flex items-center justify-between p-4" style={{ backgroundColor: BACKGROUND_LIGHT, color: TEXT_DARK }}>
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
                    <ArrowRight size={24} className="transform rotate-180" />
                </button>
                <h2 className="text-xl font-semibold">{activeCamera.name}</h2>
                <button className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
                    <X size={24} />
                </button>
            </div>

            {/* Video Player (Fondo oscuro) */}
            <div className="flex items-center justify-center flex-grow" style={{ backgroundColor: BACKGROUND_DARK }}>
                <p className="text-lg" style={{ color: GRAY_TEXT }}>
                    {activeCamera.status.includes('OK') ? 'STREAMING EN VIVO...' : 'CONEXIÓN PERDIDA'}
                </p>
            </div>

            {/* Panel Inferior de Controles (Estilo AutoX oscuro y redondeado) */}
            <div
                className="w-full p-6 pt-8 shadow-inner rounded-t-3xl md:max-w-xl md:mx-auto"
                style={{ backgroundColor: BACKGROUND_DARK, minHeight: '40vh' }}
            >
                <h3 className="mb-4 text-2xl font-bold" style={{ color: TEXT_LIGHT }}>
                    Controles y Grabaciones
                </h3>
                <div className="flex mb-6 space-x-2">
                    <button className="px-4 py-2 font-bold rounded-full cursor-pointer" style={{ backgroundColor: ACCENT_COLOR, color: TEXT_LIGHT }}>
                        Vivo
                    </button>
                    <button className="px-4 py-2 font-bold rounded-full cursor-pointer" style={{ backgroundColor: 'transparent', border: `2px solid ${GRAY_TEXT}`, color: TEXT_LIGHT }}>
                        Grabaciones (7 Días)
                    </button>
                </div>
                <div className="p-4 bg-gray-800 rounded-lg">
                    <p className="mb-2 text-sm font-medium" style={{ color: TEXT_LIGHT }}>
                        Línea de Tiempo
                    </p>
                    <div className="relative flex items-center h-10 bg-gray-600 rounded-full">
                        <div className="absolute w-2 h-4 bg-red-500 rounded-full left-1/4" title="Movimiento"></div>
                        <div className="absolute w-2 h-4 bg-red-500 rounded-full right-1/3" title="Sonido"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CameraDetail;
