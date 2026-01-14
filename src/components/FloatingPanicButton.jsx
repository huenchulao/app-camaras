import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { DANGER_COLOR, TEXT_LIGHT } from '../utils/constants';

const FloatingPanicButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="fixed p-4 transition duration-200 transform rounded-full shadow-lg bottom-20 right-4 md:right-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2 hover:scale-105 cursor-pointer"
    style={{ backgroundColor: DANGER_COLOR, zIndex: 50 }}
  >
    <AlertTriangle size={28} color={TEXT_LIGHT} />
  </button>
);

export default FloatingPanicButton;
