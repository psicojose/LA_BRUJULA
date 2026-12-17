import { ChevronLeft } from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  sectionColor?: string;
}

export function Header({ title, showBack, onBack, sectionColor }: HeaderProps) {
  return (
    <header className="header" style={{ '--accent': sectionColor || '#7C4DFF' } as React.CSSProperties}>
      <div className="header-left">
        {showBack && onBack ? (
          <button 
            className="icon-btn back-btn" 
            onClick={onBack}
            aria-label="Volver"
          >
            <ChevronLeft size={24} />
          </button>
        ) : (
          // Sin logo "B" - solo espacio vacío o nada
          <div className="logo-placeholder" />
        )}
        <h1 className="title">{title}</h1>
      </div>
      <div className="header-right">
        {/* Eliminados: Search, Bookmark, MoreHorizontal */}
      </div>
    </header>
  );
}