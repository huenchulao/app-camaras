import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { SUCCESS_COLOR, BACKGROUND_DARK, TEXT_LIGHT, GRAY_TEXT } from '../utils/constants';

const NotificationToast = ({ notification, onClose }) => {
    useEffect(() => {
        if (!notification) return;

        // Ocultar la notificación después de 3 segundos
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [notification, onClose]);

    if (!notification) return null;

    return (
        <div
            className="fixed top-4 left-1/2 transform -translate-x-1/2 p-4 rounded-xl shadow-2xl transition-all duration-300 flex items-center animate-fadeInDown"
            style={{ backgroundColor: BACKGROUND_DARK, zIndex: 70 }}
        >
            <CheckCircle size={20} style={{ color: SUCCESS_COLOR }} className="mr-3" />
            <span className="text-sm font-semibold" style={{ color: TEXT_LIGHT }}>
                {notification}
            </span>
            <button onClick={onClose} className="ml-4 p-1 rounded-full hover:bg-gray-700 cursor-pointer">
                <X size={16} color={GRAY_TEXT} />
            </button>
        </div>
    );
};

export default NotificationToast;
