import { Menu, ChevronLeft, Search, Bookmark, MoreHorizontal } from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  sectionColor?: string;
}

export function Header({ title, showBack, onBack, sectionColor }: HeaderProps) {
  return (
    <header className="header" style={{ '--accent': sectionColor || '#ff2d55' } as React.CSSProperties}>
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
          <div className="logo-icon" style={{ background: 'linear-gradient(135deg, ' + (sectionColor || '#ff2d55') + ', #c084fc)' } as React.CSSProperties}>
            <span className="logo-text">B</span>
          </div>
        )}
        <h1 className="title">{title}</h1>
      </div>
      <div className="header-right">
        <button className="icon-btn" aria-label="Buscar">
          <Search size={22} />
        </button>
        <button className="icon-btn" aria-label="Guardados">
          <Bookmark size={22} />
        </button>
        <button className="icon-btn" aria-label="Menú">
          <MoreHorizontal size={22} />
        </button>
      </div>
    </header>
  );
}