import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorScreenProps {
  error: string;
  onRetry: () => void;
}

export function ErrorScreen({ error, onRetry }: ErrorScreenProps) {
  return (
    <div className="error-screen" role="alert">
      <div className="error-icon">
        <AlertCircle size={64} color="#ff2d55" />
      </div>
      <h2>No se pudo cargar</h2>
      <p className="error-message">{error}</p>
      <button className="btn-primary" onClick={onRetry}>
        <RefreshCw size={20} />
        <span>Reintentar</span>
      </button>
    </div>
  );
}