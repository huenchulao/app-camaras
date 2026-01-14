// --- Datos Mock (Simulación de Cámaras) ---
export const camerasData = [
    { id: 1, name: 'Entrada Principal', status: 'Streaming OK', delay: '2m', color: 'bg-green-500' },
    { id: 2, name: 'Salón Comedor', status: 'Streaming OK', delay: '1m', color: 'bg-green-500' },
    { id: 3, name: 'Garaje', status: 'Grabación Deshabilitada', delay: 'Offline', color: 'bg-yellow-500' },
    { id: 4, name: 'Habitación Bebé', status: 'Streaming OK', delay: '3m', color: 'bg-green-500' },
];

export const sensorsData = [
    { id: 1, name: 'Sensor Hall', type: 'motion', status: 'Active', battery: '90%' },
    { id: 2, name: 'Ventana Cocina', type: 'door', status: 'Closed', battery: '85%' },
    { id: 3, name: 'Puerta Trasera', type: 'door', status: 'Open', battery: '15%' },
];

export const notificationsData = [
    {
        id: 1,
        title: 'Movimiento Detectado',
        message: 'Cámara Entrada Principal detectó movimiento.',
        time: 'Hace 2 min',
        type: 'alert',
        image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 2,
        title: 'Puerta Trasera Abierta',
        message: 'El sensor de puerta trasera lleva abierto 5 min.',
        time: 'Hace 5 min',
        type: 'warning',
        image: null
    },
    {
        id: 3,
        title: 'Sistema Armado',
        message: 'El sistema de seguridad se armó correctamente.',
        time: 'Hace 1 hora',
        type: 'info',
        image: null
    }
];
