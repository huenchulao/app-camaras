import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { BACKGROUND_LIGHT } from './utils/constants';
import { camerasData as initialCamerasData, sensorsData as initialSensorsData, notificationsData } from './data/mockData';

// Components
import FloatingPanicButton from './components/FloatingPanicButton';
import PanicActionSheet from './components/PanicActionSheet';
import BottomNavBar from './components/BottomNavBar';
import NotificationToast from './components/NotificationToast';

// Auth Views
import LoginView from './views/auth/LoginView';
import RegisterView from './views/auth/RegisterView';
import ForgotPasswordView from './views/auth/ForgotPasswordView';

// App Views
import DashboardHome from './views/DashboardHome';
import CameraList from './views/CameraList';
import CameraDetail from './views/CameraDetail';
import GenericTab from './views/GenericTab';
import NotificationsView from './views/NotificationsView';

const App = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login', 'register', 'forgot'
  const [userName, setUserName] = useState('');

  // App State
  const [activeCamera, setActiveCamera] = useState(null);
  const [isPanicSheetOpen, setIsPanicSheetOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('inicio');
  const [notification, setNotification] = useState(null);

  // Data State
  const [sensors, setSensors] = useState(initialSensorsData);
  const [cameras, setCameras] = useState(initialCamerasData);

  // Check for stored session on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    const storedName = localStorage.getItem('userName');
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
      if (storedName) {
        setUserName(storedName);
      }
    }
  }, []);

  const handleLogin = (name) => {
    // name is provided by RegisterView (full name) or LoginView (or simulated)
    const finalName = name || 'Usuario';
    setUserName(finalName);
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userName', finalName);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    setUserName('');
    setActiveTab('inicio');
    setAuthView('login');
    setActiveCamera(null);
  }

  // --- Handlers de Navegación y Eventos ---
  const handleCameraClick = (camera) => {
    setActiveCamera(camera);
  };

  const handleBack = () => {
    setActiveCamera(null);
    setActiveTab('camaras');
  };

  const handleMapClick = () => {
    setActiveTab('camaras');
  }

  const handlePanicAction = (actionLabel) => {
    setNotification(`Acción de Pánico Activada: ${actionLabel}`);
  }

  const handleSensorToggle = (id) => {
    setSensors(prevSensors =>
      prevSensors.map(sensor => {
        if (sensor.id === id) {
          const currentActive = sensor.active !== false;
          const newActive = !currentActive;
          return { ...sensor, active: newActive };
        }
        return sensor;
      })
    );
  };

  const handleCameraToggle = (id) => {
    setCameras(prevCameras =>
      prevCameras.map(camera => {
        if (camera.id === id) {
          const currentActive = camera.active !== false;
          const newActive = !currentActive;
          return { ...camera, active: newActive };
        }
        return camera;
      })
    );
  };

  const renderDashboardContent = () => {
    switch (activeTab) {
      case 'inicio':
        return (
          <DashboardHome
            onMapClick={handleMapClick}
            sensorsData={sensors}
            onSensorToggle={handleSensorToggle}
            activeCamerasCount={cameras.filter(c => c.active !== false).length}
            totalCamerasCount={cameras.length}
            userName={userName}
            onLogout={handleLogout}
          />
        );
      case 'camaras':
        return (
          <CameraList
            camerasData={cameras}
            onCameraClick={handleCameraClick}
            onCameraToggle={handleCameraToggle}
          />
        );
      case 'mensajes':
        return (
          <NotificationsView
            notifications={notificationsData}
          />
        );
      case 'menu':
        return (
          <div className="relative">
            <GenericTab
              title="Configuración y Soporte"
              subtitle="Accede a ajustes, ayuda y opciones de perfil."
              icon={Menu}
            />
            <div className="p-4 flex flex-col items-center">
              <div className="mb-6 p-4 bg-white rounded-xl shadow-md flex items-center w-full max-w-sm">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-600 mr-4">
                  {userName ? userName.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{userName || 'Usuario'}</h3>
                  <p className="text-gray-500 text-sm">Cuenta Activa</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full max-w-sm px-6 py-3 bg-red-500 text-white rounded-xl font-bold shadow-lg hover:bg-red-600 transition-transform active:scale-95"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (!isAuthenticated) {
    if (authView === 'login') return <LoginView onLogin={handleLogin} onNavigate={setAuthView} />;
    if (authView === 'register') return <RegisterView onRegister={handleLogin} onNavigate={setAuthView} />;
    if (authView === 'forgot') return <ForgotPasswordView onNavigate={setAuthView} />;
    return <LoginView onLogin={handleLogin} onNavigate={setAuthView} />;
  }

  const currentPage = activeCamera ? 'detail' : 'dashboard';

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: BACKGROUND_LIGHT }}>
      <style>{`
        /* Animaciones CSS */
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        @keyframes fadeInDown {
          0% { opacity: 0; transform: translate(-50%, -20px); }
          100% { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fadeInDown {
            animation: fadeInDown 0.3s ease-out;
        }
      `}</style>

      <div className="md:max-w-xl md:mx-auto">
        {currentPage === 'dashboard' ? renderDashboardContent() : <CameraDetail activeCamera={activeCamera} onBack={handleBack} />}
      </div>

      {currentPage === 'dashboard' && (
        <>
          <FloatingPanicButton onClick={() => setIsPanicSheetOpen(true)} />
          <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
        </>
      )}

      <PanicActionSheet
        isOpen={isPanicSheetOpen}
        onClose={() => setIsPanicSheetOpen(false)}
        onActionTriggered={handlePanicAction}
      />
      <NotificationToast
        notification={notification}
        onClose={() => setNotification(null)}
      />
    </div>
  );
};

export default App;
