export function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-label="Cargando contenido">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring reverse"></div>
        <div className="spinner-core">
          <span className="loading-b">B</span>
        </div>
      </div>
      <p className="loading-text">Cargando brújula...</p>
    </div>
  );
}