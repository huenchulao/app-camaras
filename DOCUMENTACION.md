# Documentación del Proyecto - Infobl@ck Front

## 1. Resumen del Trabajo Realizado
En esta sesión de desarrollo, hemos transformado un prototipo básico en una **Aplicación Web Progresiva (PWA)** completa, modular y lista para producción.

### Hitos Principales:
*   **Refactorización de Arquitectura:** Se descompuso un archivo monolítico (`SecurityDashboard.jsx`) en múltiples componentes reutilizables (`CameraCard`, `SensorCard`, `NotificationToast`) y vistas dedicadas (`DashboardHome`, `CameraList`, `NotificationsView`).
*   **Configuración Técnica:** Se migró de TailwindCSS vía CDN a una configuración profesional de **PostCSS + Vite** para mejor rendimiento.
*   **Implementación PWA:** Se configuró `vite-plugin-pwa` para generar un **Service Worker**, permitiendo que la app funcione offline y sea instalable en dispositivos móviles con el nombre "Infobl@ck".
*   **Sistema de Seguridad (Auth):** Se desarrolló un flujo completo de autenticación (Login, Registro, Recuperación) con persistencia de sesión y protección de rutas.
*   **Preparación para Despliegue:** Se generó la carpeta `dist/` optimizada y se configuraron las redirecciones (`_redirects`) para soportar rutas SPA en Netlify.

---

## 2. Funcionalidades del Frontend (React)

El frontend está construido con **React 19** y **TailwindCSS 4**, enfocado en una estética "Dark Premium" (Infobl@ck).

### Módulos Principales:

#### 🔐 Autenticación y Seguridad
*   **Login Visual:** Interfaz moderna con validación de credenciales simulada.
*   **Registro de Usuarios:** Permite crear cuentas; el nombre del usuario se guarda y se muestra en la bienvenida del Dashboard.
*   **Persistencia:** Utiliza `localStorage` para recordar al usuario, evitando que tenga que iniciar sesión cada vez que abre la app.
*   **Logout:** Botón accesible en el encabezado y en el menú para cerrar sesión de forma segura.

#### 🏠 Dashboard Principal (Inicio)
*   **Mapa Interactivo:** Integración de OpenStreetMap mostrando la ubicación del hogar.
*   **Estado del Sistema:** Indicadores en tiempo real de cámaras activas y últimas alertas.
*   **Sensores Inteligentes:** Tarjetas para sensores (Movimiento, Puertas) que permiten **activar/desactivar** la vigilancia con interruptores interactivos.

#### 📷 Gestión de Cámaras
*   **Listado Interactivo:** Visualización de todas las cámaras con interruptores para encenderlas/apagarlas individualmente.
*   **Detalle de Cámara:** Al hacer clic en una cámara, se abre una vista detallada con transmisión (simulada) y controles PTZ (Pan-Tilt-Zoom).

#### 🔔 Centro de Notificaciones
*   **Alertas Ricas:** Historial de eventos de seguridad que incluye imágenes de evidencia (ej: "Movimiento detectado").
*   **Toast Emergentes:** Avisos visuales temporales cuando ocurren acciones importantes.

#### 📱 Experiencia Móvil (PWA)
*   **Instalable:** Cumple con todos los requisitos para mostrar el botón "Instalar App" en Android e iOS.
*   **Iconos Adaptables:** Iconos configurados con `maskable` para verse bien en cualquier dispositivo.
*   **Splash Screen:** Pantalla de carga con los colores de la marca (Blanco/Negro).

---

## 3. Guía de Comandos

### Instalación
```bash
npm install
```

### Desarrollo
```bash
npm run dev
```

### Construcción (Producción)
Genera la carpeta `dist` lista para subir a Netlify/Vercel.
```bash
npm run build
```
