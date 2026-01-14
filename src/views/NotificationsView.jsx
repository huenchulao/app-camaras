import React from 'react';
import { Bell } from 'lucide-react';
import NotificationItem from '../components/NotificationItem';
import { TEXT_DARK, GRAY_TEXT, TEXT_LIGHT, BACKGROUND_DARK, ACCENT_COLOR } from '../utils/constants';

const NotificationsView = ({ notifications }) => {
    return (
        <div className="max-w-xl min-h-screen p-4 pt-6 mx-auto md:pt-10" style={{ paddingBottom: '6rem' }}>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold" style={{ color: TEXT_DARK }}>Alertas</h1>
                <div className="p-2 rounded-full shadow-sm" style={{ backgroundColor: BACKGROUND_DARK }}>
                    <Bell size={24} color={ACCENT_COLOR} />
                </div>
            </div>

            {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center mt-20 text-center">
                    <Bell size={48} className="text-gray-300 mb-4" />
                    <p style={{ color: GRAY_TEXT }}>No tienes notificaciones nuevas.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {notifications.map(notification => (
                        <NotificationItem key={notification.id} notification={notification} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default NotificationsView;
