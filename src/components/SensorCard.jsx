import React from 'react';
import { Activity, DoorOpen, DoorClosed, Battery } from 'lucide-react';
import { BACKGROUND_DARK, TEXT_LIGHT, GRAY_TEXT, ACCENT_COLOR, DANGER_COLOR } from '../utils/constants';

const SensorCard = ({ sensor, onToggle }) => {
    // Determine if the sensor is "active" (monitoring)
    const isMonitoring = sensor.active !== false; // Default to true if undefined

    // Status logic: 
    // If not monitoring -> Show "Inactivo"
    // If monitoring -> Show actual status (Open/Motion/Closed)
    const displayStatus = isMonitoring ? sensor.status : 'Inactivo';

    // Alert logic: Only alert if monitoring AND status is critical
    const isAlert = isMonitoring && (sensor.status === 'Open' || sensor.status === 'Motion');

    const Icon = sensor.type === 'motion' ? Activity : (sensor.status === 'Open' ? DoorOpen : DoorClosed);

    const handleToggle = (e) => {
        e.stopPropagation();
        onToggle(sensor.id);
    };

    return (
        <div
            className={`p-4 rounded-xl shadow-lg flex items-center justify-between transition-opacity duration-300 ${!isMonitoring ? 'opacity-60' : 'opacity-100'}`}
            style={{ backgroundColor: BACKGROUND_DARK }}
        >
            <div className="flex items-center">
                <div className={`p-2 rounded-full mr-3 ${isAlert ? 'bg-red-500/20' : (isMonitoring ? 'bg-blue-500/20' : 'bg-gray-700')}`}>
                    <Icon size={24} color={isAlert ? DANGER_COLOR : (isMonitoring ? ACCENT_COLOR : GRAY_TEXT)} />
                </div>
                <div>
                    <h4 className="font-semibold" style={{ color: TEXT_LIGHT }}>{sensor.name}</h4>
                    <p className="text-xs" style={{ color: GRAY_TEXT }}>
                        {sensor.type === 'motion' ? 'Sensor de Movimiento' : 'Sensor de Puerta/Ventana'}
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-end">
                {/* Toggle Switch */}
                <div
                    onClick={handleToggle}
                    className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isMonitoring ? 'bg-green-500' : 'bg-gray-600'}`}
                >
                    <div
                        className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${isMonitoring ? 'translate-x-4' : 'translate-x-0'}`}
                    ></div>
                </div>

                <div className="flex items-center justify-end mt-2 text-xs" style={{ color: GRAY_TEXT }}>
                    <span className={`font-bold mr-2 ${isAlert ? 'text-red-500' : (isMonitoring ? 'text-green-500' : 'text-gray-500')}`}>
                        {displayStatus}
                    </span>
                    <Battery size={12} className="mr-1" /> {sensor.battery}
                </div>
            </div>
        </div>
    );
};

export default SensorCard;
