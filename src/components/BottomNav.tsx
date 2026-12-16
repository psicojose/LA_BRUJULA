import { Home, BookOpen, HelpCircle } from 'lucide-react';

type View = 'home' | 'feed' | 'dudas';
type SectionId = 'economia' | 'familia' | 'motivacion' | 'estudios' | 'dudas';

interface BottomNavProps {
  currentView: View;
  onNavigate: (view: View) => void;
  selectedSection?: string | null;
  onSelectSection?: (sectionId: string | null) => void;
}

const NAV_ITEMS = [
  { id: 'home' as View, icon: Home, label: 'Inicio' },
  { id: 'feed' as View, icon: BookOpen, label: 'Feed' },
  { id: 'dudas' as View, icon: HelpCircle, label: 'Dudas' },
];

export function BottomNav({ currentView, onNavigate }: BottomNavProps) {
  return (
    <nav className="bottom-nav" role="navigation" aria-label="Navegación principal">
      {NAV_ITEMS.map((item) => {
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            className={'nav-item ' + (isActive ? 'active' : '')}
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