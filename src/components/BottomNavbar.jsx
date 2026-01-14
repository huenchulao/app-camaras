import React from 'react';
import { Home, Camera, Bell, Menu } from 'lucide-react';
import { ACCENT_COLOR, GRAY_TEXT, BACKGROUND_DARK } from '../utils/constants';

const BottomNavBar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: 'Inicio', icon: Home, tab: 'inicio' },
    { name: 'Cámaras', icon: Camera, tab: 'camaras' },
    { name: 'Mensajes', icon: Bell, tab: 'mensajes' },
    { name: 'Menú', icon: Menu, tab: 'menu' },
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 flex items-center justify-around h-16 border-t border-gray-700 shadow-2xl md:max-w-xl md:mx-auto"
      style={{ backgroundColor: BACKGROUND_DARK, zIndex: 40 }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.tab;
        return (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.tab)}
            className={`flex flex-col items-center justify-center p-1 w-full transition-colors duration-200 cursor-pointer ${isActive ? 'text-white' : 'text-gray-500'}`}
          >
            <tab.icon size={24} color={isActive ? ACCENT_COLOR : GRAY_TEXT} />
            <span className={`text-xs mt-1 ${isActive ? 'font-bold' : 'font-medium'}`} style={{ color: isActive ? ACCENT_COLOR : GRAY_TEXT }}>
              {tab.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNavBar;
