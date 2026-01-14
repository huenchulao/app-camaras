import React from 'react';
import { Camera, ArrowRight } from 'lucide-react';
import { ACCENT_COLOR, DANGER_COLOR, BACKGROUND_DARK, TEXT_LIGHT, GRAY_TEXT } from '../utils/constants';

const CameraCard = ({ camera, onClick, onToggle }) => {
  const isMonitoring = camera.active !== false;

  // Status logic
  const isOnline = isMonitoring && camera.status.includes('OK');
  const delayText = isOnline ? `${camera.delay} Latencia` : (isMonitoring ? 'Sin Conexión' : 'Apagada');
  const statusColor = isOnline ? ACCENT_COLOR : (isMonitoring ? DANGER_COLOR : GRAY_TEXT);
  const statusText = isMonitoring ? camera.status : 'Desactivada';

  const handleToggle = (e) => {
    e.stopPropagation();
    onToggle(camera.id);
  };

  return (
    <div
      onClick={() => isMonitoring && onClick(camera)}
      className={`p-4 mb-4 rounded-xl shadow-xl transition-all duration-300 transform ${isMonitoring ? 'hover:shadow-2xl hover:scale-[1.01] cursor-pointer opacity-100' : 'opacity-60 cursor-default'}`}
      style={{ backgroundColor: BACKGROUND_DARK }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Camera size={24} color={statusColor} className="mr-3" />
          <div>
            <h3 className="text-lg font-semibold" style={{ color: TEXT_LIGHT }}>
              {camera.name}
            </h3>
            <p className="text-xs font-medium" style={{ color: statusColor }}>
              {statusText}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          {/* Toggle Switch */}
          <div
            onClick={handleToggle}
            className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isMonitoring ? 'bg-green-500' : 'bg-gray-600'}`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${isMonitoring ? 'translate-x-4' : 'translate-x-0'}`}
            ></div>
          </div>

          <div className="text-right">
            <p className="text-sm font-bold" style={{ color: isOnline ? TEXT_LIGHT : GRAY_TEXT }}>
              {isMonitoring ? camera.delay : '--'}
            </p>
            <p className="text-xs" style={{ color: GRAY_TEXT }}>
              {delayText}
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-center h-24 mt-3 overflow-hidden bg-gray-800 rounded-lg">
        <span className="text-xl font-medium" style={{ color: GRAY_TEXT }}>
          {isMonitoring ? 'LIVE FEED Placeholder' : 'CÁMARA INACTIVA'}
        </span>
        <div className={`absolute top-2 left-2 w-3 h-3 rounded-full ${isOnline ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></div>
      </div>

      {isMonitoring && (
        <div className="flex justify-end mt-3">
          <span className="flex items-center text-xs font-semibold" style={{ color: ACCENT_COLOR }}>
            Ver Detalle <ArrowRight size={14} className="ml-1" />
          </span>
        </div>
      )}
    </div>
  );
};

export default CameraCard;
