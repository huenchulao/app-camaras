import React from 'react';
import { Phone, Users, MessageSquare, X } from 'lucide-react';
import { DANGER_COLOR, ACCENT_COLOR, BACKGROUND_DARK, TEXT_LIGHT, GRAY_TEXT } from '../utils/constants';

const PanicActionSheet = ({ isOpen, onClose, onActionTriggered }) => {
  if (!isOpen) return null;

  const handleAction = (actionLabel) => {
    onActionTriggered(actionLabel);
    onClose();
  };

  const actionButtons = [
    { label: 'Llamar a Policía (133)', icon: Phone, color: DANGER_COLOR, action: 'Llamada al 133' },
    { label: 'Notificar a Familiares', icon: Users, color: ACCENT_COLOR, action: 'Notificación Familiar' },
    { label: 'Soporte Vía WhatsApp', icon: MessageSquare, color: '#25D366', action: 'Abrir WhatsApp' },
  ];

  return (
    <div className="fixed inset-0 flex items-end justify-center bg-black/70" style={{ zIndex: 60 }} onClick={onClose}>
      <div
        className="w-full max-w-lg p-6 pt-8 shadow-2xl rounded-t-3xl animate-slideUp"
        style={{ backgroundColor: BACKGROUND_DARK }}
        onClick={(e) => e.stopPropagation()} // Evita cerrar al hacer clic dentro
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold" style={{ color: TEXT_LIGHT }}>
            Panel de Emergencia
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-800 cursor-pointer">
            <X size={24} color={GRAY_TEXT} />
          </button>
        </div>
        <p className="mb-6 text-sm" style={{ color: GRAY_TEXT }}>
          Seleccione una acción rápida o un canal de soporte.
        </p>
        <div className="space-y-4">
          {actionButtons.map((btn) => (
            <button
              key={btn.label}
              onClick={() => handleAction(btn.label)}
              className="w-full p-4 rounded-xl text-center font-bold transition duration-200 transform hover:scale-[1.01] flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: btn.color, color: TEXT_LIGHT }}
            >
              <btn.icon size={20} className="mr-3" />
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PanicActionSheet;
