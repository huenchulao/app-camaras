import React from 'react';
import { ArrowRight, Camera, Bell, LogOut } from 'lucide-react';
import { TEXT_DARK, GRAY_TEXT, ACCENT_COLOR, BACKGROUND_DARK, TEXT_LIGHT, DANGER_COLOR } from '../utils/constants';
import SensorCard from '../components/SensorCard';

const DashboardHome = ({ onMapClick, sensorsData, onSensorToggle, activeCamerasCount, totalCamerasCount, userName, onLogout }) => {
    const dashboardLayoutClasses = "p-4 pt-6 md:pt-10 max-w-xl mx-auto";

    return (
        <div className={dashboardLayoutClasses} style={{ color: TEXT_DARK, paddingBottom: '6rem' }}>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="mb-1 text-3xl font-bold">Hola, {userName || 'Usuario'}</h1>
                    <p className="text-lg" style={{ color: GRAY_TEXT }}>
                        Vista general de tu hogar.
                    </p>
                </div>
                <button
                    onClick={onLogout}
                    className="p-2 rounded-lg hover:bg-red-100 transition-colors"
                    title="Cerrar Sesión"
                >
                    <LogOut size={24} color={DANGER_COLOR} />
                </button>
            </div>

            {/* Map Section */}
            <div
                onClick={onMapClick}
                className="w-full mb-8 overflow-hidden border-4 shadow-xl rounded-xl cursor-pointer transition duration-300 transform hover:scale-[1.01]"
                style={{ borderColor: ACCENT_COLOR, backgroundColor: BACKGROUND_DARK }}
            >
                <div className="relative w-full h-[250px] rounded-t-xl overflow-hidden">
                    <iframe
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        scrolling="no"
                        marginHeight="0"
                        marginWidth="0"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=-71.6000,-35.8500,-71.5000,-35.7500&amp;layer=mapnik&amp;marker=-35.8000,-71.5500"
                        style={{ border: 0 }}
                        title="OpenStreetMap Interactive Map"
                    ></iframe>
                    <div className="absolute top-0 left-0 right-0 p-2 text-center bg-black/50">
                        <span className="text-sm font-bold text-white flex items-center justify-center">
                            Ubicación Central: Linares, Maule, Chile (Toca para ver Cámaras) <ArrowRight size={20} className="ml-2" />
                        </span>
                    </div>
                </div>
                <div className="p-3 text-center">
                    <span className="text-sm font-medium" style={{ color: GRAY_TEXT }}>
                        Tu hogar está en Paz. Última actualización: 10s
                    </span>
                </div>
            </div>

            {/* System Status */}
            <h2 className="mb-4 text-2xl font-bold" style={{ color: TEXT_DARK }}>
                Estado del Sistema
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-8">
                <div className="flex items-center justify-between p-4 shadow-lg rounded-xl" style={{ backgroundColor: BACKGROUND_DARK, color: TEXT_LIGHT }}>
                    <div>
                        <p className="text-sm" style={{ color: GRAY_TEXT }}>Cámaras Activas</p>
                        <p className="mt-1 text-3xl font-bold" style={{ color: ACCENT_COLOR }}>
                            {activeCamerasCount}/{totalCamerasCount}
                        </p>
                    </div>
                    <Camera size={32} color={ACCENT_COLOR} />
                </div>
                <div className="flex items-center justify-between p-4 shadow-lg rounded-xl" style={{ backgroundColor: BACKGROUND_DARK, color: TEXT_LIGHT }}>
                    <div>
                        <p className="text-sm" style={{ color: GRAY_TEXT }}>Última Alerta</p>
                        <p className="mt-1 font-bold text-md" style={{ color: DANGER_COLOR }}>Movimiento (10:30)</p>
                    </div>
                    <Bell size={32} color={DANGER_COLOR} />
                </div>
            </div>

            {/* Sensors Section */}
            <h2 className="mb-4 text-2xl font-bold" style={{ color: TEXT_DARK }}>
                Sensores
            </h2>
            <div className="space-y-4">
                {sensorsData && sensorsData.map(sensor => (
                    <SensorCard
                        key={sensor.id}
                        sensor={sensor}
                        onToggle={onSensorToggle}
                    />
                ))}
            </div>
        </div>
    );
};

export default DashboardHome;
