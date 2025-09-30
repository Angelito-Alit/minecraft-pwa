import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
  
import { messaging } from './firebase';
import { getToken, onMessage } from 'firebase/messaging';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// Función helper para mostrar notificaciones
async function showNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        registration.showNotification(title, {
          body: body,
          icon: '/logo192.png',
          badge: '/logo192.png',
          vibrate: [200, 100, 200]
        });
      }
    } catch (error) {
      console.error('Error mostrando notificación:', error);
    }
  }
}

// Configuración de notificaciones push
async function setupNotifications() {
  try {
    if (!messaging) {
      console.log('Firebase Messaging no disponible en este navegador');
      return;
    }

    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: process.env.REACT_APP_VAPID_PUBLIC_KEY
      });
      
      if (token) {
        console.log('Token FCM:', token);
        fetch('/api/subscribe', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ token })
        }).catch(err => console.log('Error suscribiendo:', err));
        
        showNotification('Minecraft PWA', 'Notificaciones activadas correctamente');
      }
    }
  } catch (error) {
    console.log('Error configurando notificaciones:', error);
  }
}

// Escucha mensajes 
if (messaging) {
  onMessage(messaging, async (payload) => {
    console.log('Mensaje recibido:', payload);
    showNotification(
      payload.notification.title,
      payload.notification.body
    );
  });
}

// Inicializa notificaciones
setupNotifications();

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.deferredPrompt = e;
  showInstallButton();
});

function showInstallButton() {
  const installButton = document.createElement('button');
  installButton.innerText = '📱 Instalar App';
  installButton.className = 'install-btn';
  installButton.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    background: #4CAF50;
    color: white;
    border: none;
    padding: 12px 16px;
    border-radius: 25px;
    font-family: 'Press Start 2P', monospace;
    font-size: 10px;
    cursor: pointer;
    z-index: 1000;
    box-shadow: 0 4px 8px rgba(0,0,0,0.3);
  `;
  
  installButton.addEventListener('click', async () => {
    if (window.deferredPrompt) {
      window.deferredPrompt.prompt();
      const choiceResult = await window.deferredPrompt.userChoice;
      
      if (choiceResult.outcome === 'accepted') {
        console.log('Usuario instaló la PWA');
      }
      
      window.deferredPrompt = null;
      installButton.remove();
    }
  });
  
  document.body.appendChild(installButton);
}