import React from 'react';
import { Bell, AlertTriangle, Info, Clock, Image as ImageIcon } from 'lucide-react';
import { BACKGROUND_DARK, TEXT_LIGHT, GRAY_TEXT, ACCENT_COLOR, DANGER_COLOR } from '../utils/constants';

const NotificationItem = ({ notification }) => {
    const getIcon = () => {
        switch (notification.type) {
            case 'alert': return <AlertTriangle size={20} color={DANGER_COLOR} />;
            case 'warning': return <Bell size={20} color="#FFCC00" />;
            default: return <Info size={20} color={ACCENT_COLOR} />;
        }
    };

    return (
        <div className="p-4 mb-4 rounded-xl shadow-lg animate-fadeInDown" style={{ backgroundColor: BACKGROUND_DARK }}>
            <div className="flex items-start">
                <div className="mt-1 mr-3">
                    {getIcon()}
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm" style={{ color: TEXT_LIGHT }}>{notification.title}</h4>
                        <span className="flex items-center text-xs" style={{ color: GRAY_TEXT }}>
                            <Clock size={12} className="mr-1" /> {notification.time}
                        </span>
                    </div>
                    <p className="text-sm mt-1 mb-2" style={{ color: GRAY_TEXT }}>{notification.message}</p>

                    {notification.image && (
                        <div className="mt-3 relative rounded-lg overflow-hidden h-32 w-full bg-black/50">
                            <img
                                src={notification.image}
                                alt="Evidence"
                                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                            />
                            <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-xs text-white flex items-center">
                                <ImageIcon size={12} className="mr-1" /> Ver Foto
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NotificationItem;
