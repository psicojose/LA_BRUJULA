import { useEffect, useState, useCallback } from 'react';
import { Compass, Sparkles, Shuffle, RefreshCw, Info, Heart, ChevronLeft, ChevronRight, Home, BookOpen, Heart as HeartIcon, TrendingUp, Search, X } from 'lucide-react';
import { CategoryTabs } from './components/CategoryTabs';
import { CardDeck } from './components/CardDeck';
import { InstallPrompt } from './components/InstallPrompt';
import { UpdateBanner } from './components/UpdateBanner';
import { usePWA } from './hooks/usePWA';
import { useContent } from './hooks/useContent';
import type { CardData, Category } from './types';

function App() {
  const { categories, cards, loading, error, refresh } = useContent();
  const { canInstall, install, isInstalled } = usePWA();
  const [showInfo, setShowInfo] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredCards = selectedCategory
    ? cards.filter(c => c.categoryId === selectedCategory)
    : cards;

  const nextCard = useCallback(() => setCurrentIndex(i => (i + 1) % filteredCards.length), [filteredCards.length]);
  const prevCard = useCallback(() => setCurrentIndex(i => (i - 1 + filteredCards.length) % filteredCards.length), [filteredCards.length]);
  const randomCard = useCallback(() => setCurrentIndex(Math.floor(Math.random() * filteredCards.length)), [filteredCards.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case 'ArrowRight': case ' ': nextCard(); break;
        case 'ArrowLeft': prevCard(); break;
        case 'r': case 'R': randomCard(); break;
        case 'i': case 'I': setShowInfo(!showInfo); break;
        case 'Escape': setSelectedCategory(null); break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextCard, prevCard, randomCard, showInfo]);

  // Reset index when category changes
  useEffect(() => { setCurrentIndex(0); }, [selectedCategory]);

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen error={error} onRetry={refresh} />;

  const currentCard = filteredCards[currentIndex];

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <Compass className="logo" aria-hidden="true" />
          <h1>Brújula Teen</h1>
        </div>
        <div className="header-right">
          <button className="icon-btn" onClick={() => setShowInfo(!showInfo)} aria-label="Ayuda">
            <Info size={20} />
          </button>
          {canInstall && <InstallPrompt onInstall={install} />}
        </div>
      </header>

      <UpdateBanner />

      <main className="main" role="main">
        <CategoryTabs
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {filteredCards.length === 0 ? (
          <EmptyState category={categories.find(c => c.id === selectedCategory)} onClear={() => setSelectedCategory(null)} />
        ) : (
          <>
            <CardDeck
              cards={filteredCards}
              categories={categories}
              currentIndex={currentIndex}
              onNext={nextCard}
              onPrev={prevCard}
            />

            <nav className="controls" aria-label="Navegación">
              <button className="control-btn" onClick={prevCard} aria-label="Anterior">
                <ChevronLeft size={24} />
              </button>
              <button className="control-btn primary" onClick={nextCard} aria-label="Siguiente">
                <Sparkles size={24} />
              </button>
              <button className="control-btn" onClick={randomCard} aria-label="Aleatoria">
                <Shuffle size={24} />
              </button>
            </nav>

            <div className="progress" aria-label={`Tarjeta ${currentIndex + 1} de ${filteredCards.length}`}>
              {filteredCards.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Tarjeta ${i + 1}`}
                  aria-current={i === currentIndex ? 'true' : 'false'}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <p>Hecho con <Heart className="inline" aria-hidden="true" /> para mentes curiosas</p>
        <p className="version">v1.0 • {filteredCards.length} tarjetas • {categories.length} categorías</p>
      </footer>

      {showInfo && (
        <InfoModal onClose={() => setShowInfo(false)} />
      )}
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <Compass className="logo-spin" size={48} aria-hidden="true" />
      <p>Cargando brújula...</p>
    </div>
  );
}

function ErrorScreen({ error, onRetry }: { error: string; onRetry: () => void }) {
  return (
    <div className="error-screen">
      <AlertCircle size={48} color="#ef4444" aria-hidden="true" />
      <h2>No se pudo cargar el contenido</h2>
      <p>{error}</p>
      <button className="btn-primary" onClick={onRetry}>
        <RefreshCw size={18} className="inline" aria-hidden="true" />
        Reintentar
      </button>
    </div>
  );
}

function EmptyState({ category, onClear }: { category?: Category; onClear: () => void }) {
  return (
    <div className="empty-state">
      <BookOpen size={48} color="var(--text-muted)" aria-hidden="true" />
      <h3>Sin tarjetas en {category?.name || 'esta categoría'}</h3>
      <p>Añade tarjetas en <code>content/cards/</code> y ejecuta <code>npm run content:build</code></p>
      <button className="btn-secondary" onClick={onClear}>Volver a todas</button>
    </div>
  );
}

function InfoModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="info-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2 id="info-title">¿Cómo funciona?</h2>
        <ul>
          <li><kbd>→</kbd> / <kbd>Espacio</kbd> = Siguiente</li>
          <li><kbd>←</kbd> = Anterior</li>
          <li><kbd>R</kbd> = Aleatoria</li>
          <li><kbd>Esc</kbd> = Quitar filtro categoría</li>
          <li><kbd>I</kbd> = Cerrar ayuda</li>
        </ul>
        <p>Desliza ← → en móvil. Toca pestañas arriba para filtrar por categoría.</p>
        <button className="btn-primary" onClick={onClose}>Entendido</button>
      </div>
    </div>
  );
}

// Icono auxiliar para error
function AlertCircle({ size = 24, color = 'currentColor', ...props }: React.SVGProps<SVGSVGElement> & { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

export default App;