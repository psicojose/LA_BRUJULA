import { CategoryTabsProps } from '../types';
import { Home, BookOpen, Heart, TrendingUp, Search } from 'lucide-react';

const iconMap: Record<string, typeof Home> = {
  economia: TrendingUp,
  familia: Heart,
  motivacion: BookOpen,
  estudios: Search,
};

export function CategoryTabs({ categories, selected, onSelect }: CategoryTabsProps) {
  return (
    <div className="tabs-container" role="tablist" aria-label="Categorías">
      <button
        role="tab"
        className={`tab-btn ${selected === null ? 'active' : ''}`}
        onClick={() => onSelect(null)}
        aria-selected={selected === null}
        aria-controls="all-cards"
      >
        <Home className="tab-icon" aria-hidden="true" />
        <span>Todas</span>
      </button>
      {categories.map(cat => {
        const Icon = iconMap[cat.id] || BookOpen;
        return (
          <button
            key={cat.id}
            role="tab"
            className={`tab-btn ${selected === cat.id ? 'active' : ''}`}
            style={{ '--tab-color': cat.color } as React.CSSProperties}
            onClick={() => onSelect(cat.id)}
            aria-selected={selected === cat.id}
            aria-controls={`cards-${cat.id}`}
          >
            <Icon className="tab-icon" aria-hidden="true" style={{ color: selected === cat.id ? cat.color : 'inherit' } as React.CSSProperties} />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}