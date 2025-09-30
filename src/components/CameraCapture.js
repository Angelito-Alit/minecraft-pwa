import React, { useState, useRef } from 'react';

function CameraCapture() {
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState(null);
  const [isSupported, setIsSupported] = useState(true);
  const videoRef = useRef();
  const streamRef = useRef();

  React.useEffect(() => {
    // Verifica si la cámara está disponible
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setIsSupported(false);
      setError('Cámara no disponible en este contexto (requiere HTTPS)');
    }
  }, []);

  const startCamera = async () => {
    if (!isSupported) {
      setError('La cámara requiere HTTPS o localhost para funcionar');
      return;
    }

    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setIsActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      setError('Error: ' + err.message);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsActive(false);
  };

  if (!isSupported) {
    return (
      <div style={{padding: '20px', textAlign: 'center', background: '#3E2723', borderRadius: '8px'}}>
        <h3>📸 Cámara del Dispositivo</h3>
        <p style={{color: '#ff5555', fontSize: '12px'}}>
          ⚠️ La cámara solo funciona en HTTPS o localhost
        </p>
        <p style={{fontSize: '10px', opacity: '0.7'}}>
          Accede desde http://localhost:5000 para usar la cámara
        </p>
      </div>
    );
  }

  return (
    <div style={{padding: '20px', textAlign: 'center', background: '#3E2723', borderRadius: '8px'}}>
      <h3>📸 Cámara del Dispositivo</h3>
      
      {error && <p style={{color: '#ff5555', fontSize: '12px'}}>{error}</p>}
      
      {!isActive && (
        <button onClick={startCamera} className="minecraft-btn">
          Activar Cámara
        </button>
      )}
      
      {isActive && (
        <div>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted
            style={{
              width: '100%', 
              maxWidth: '400px', 
              height: '300px',
              border: '2px solid #4CAF50',
              borderRadius: '8px',
              background: '#000'
            }}
          />
          <br />
          <button onClick={stopCamera} className="minecraft-btn" style={{marginTop: '10px'}}>
            Cerrar Cámara
          </button>
        </div>
      )}
    </div>
  );
}

export default CameraCapture;