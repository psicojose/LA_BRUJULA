import { Home, BookOpen, HelpCircle, Search, Menu } from 'lucide-react';

interface BottomNavProps {
  currentView: 'home' | 'feed' | 'dudas';
  onNavigate: (view: 'home' | 'feed' | 'dudas') => void;
  selectedSection?: string | null;
  onSelectSection?: (sectionId: string | null) => void;
}

const NAV_ITEMS = [
  { id: 'home' as const, icon: Home, label: 'Inicio' },
  { id: 'feed' as const, icon: BookOpen, label: 'Feed' },
  { id: 'dudas' as const, icon: HelpCircle, label: 'Dudas' },
];

export function BottomNav({ currentView, onNavigate }: BottomNavProps) {
  return (
    <nav className="bottom-nav" role="navigation" aria-label="Navegación principal">
      {NAV_ITEMS.map((item) => {
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <item.icon size={24} className="nav-icon" />
            <span className="nav-label">{item.label}</span>
            {isActive && <span className="active-indicator" />}
          </button>
        );
      })}
    </nav>
  );
}