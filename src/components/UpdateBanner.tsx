import { useState, useEffect } from 'react';
import { RefreshCw, X } from 'lucide-react';

export function UpdateBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.ready.then(registration => {
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              setShow(true);
            }
          });
        }
      });
    });
  }, []);

  if (!show) return null;

  return (
    <div className="update-banner" role="status" aria-live="polite">
      <RefreshCw size={18} className="spin" aria-hidden="true" />
      <span>Nueva version disponible</span>
      <button className="btn-primary" onClick={() => window.location.reload()}>
        Actualizar
      </button>
      <button onClick={() => setShow(false)} aria-label="Descartar">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}