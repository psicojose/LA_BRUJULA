import { SectionIcon } from './SectionIcon';

interface Section {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface SectionGridProps {
  sections: Array<{ id: string; name: string; icon: string; color: string }>;
  onSelect: (sectionId: string) => void;
}

export function SectionGrid({ sections, onSelect }: SectionGridProps) {
  return (
    <section className="section-grid" aria-label="Categorías">
      <div className="section-grid-header">
        <h2>Explorar</h2>
        <p className="subtitle">Elige una categoría para empezar</p>
      </div>
      <div className="section-grid-list" role="list" aria-label="Categorías disponibles">
        {sections.map((section) => (
          <SectionIcon
            key={section.id}
            name={section.icon}
            color={section.color}
            size={100}
            aria-label={section.name}
            onClick={() => onSelect(section.id)}
          >
            <span className="section-icon-label">{section.name}</span>
          </SectionIcon>
        ))}
      </div>
    </section>
  );
}