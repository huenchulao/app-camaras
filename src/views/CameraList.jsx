import React from 'react';
import { Home } from 'lucide-react';
import CameraCard from '../components/CameraCard';
import { BACKGROUND_DARK, ACCENT_COLOR, TEXT_LIGHT, TEXT_DARK, GRAY_TEXT } from '../utils/constants';

const CameraList = ({ camerasData, onCameraClick, onCameraToggle }) => {
    return (
        <div className="max-w-xl min-h-screen p-4 pt-6 mx-auto md:pt-10" style={{ paddingBottom: '6rem' }}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center p-2 rounded-full shadow-lg" style={{ backgroundColor: BACKGROUND_DARK }}>
                    <Home size={24} color={ACCENT_COLOR} />
                    <p className="ml-3 text-lg font-bold" style={{ color: TEXT_LIGHT }}>Casa</p>
                </div>
            </div>
            <h1 className="mb-2 text-3xl font-bold" style={{ color: TEXT_DARK }}>
                Cámaras
            </h1>
            <h4 className="mb-6 text-xl" style={{ color: GRAY_TEXT }}>
                ¿Qué deseas ver hoy?
            </h4>
            <div className="space-y-4">
                {camerasData.map((camera) => (
                    <CameraCard
                        key={camera.id}
                        camera={camera}
                        onClick={onCameraClick}
                        onToggle={onCameraToggle}
                    />
                ))}
            </div>
        </div>
    );
};

export default CameraList;
