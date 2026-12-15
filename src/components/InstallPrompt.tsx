import { useState } from 'react';
import { InstallPromptProps } from '../types';
import { Download, X } from 'lucide-react';

export function InstallPrompt({ onInstall }: InstallPromptProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <button
      className="install-prompt"
      onClick={async () => {
        await onInstall();
        setDismissed(true);
      }}
      aria-label="Instalar Brújula Teen en la pantalla de inicio"
    >
      <Download size={16} aria-hidden="true" />
      <span>Instalar app</span>
      <button
        className="dismiss-btn"
        onClick={(e) => { e.stopPropagation(); setDismissed(true); }}
        aria-label="Ocultar aviso de instalación"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </button>
  );
}