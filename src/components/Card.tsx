import { CardProps } from '../types';

export function Card({ card, categoryColor, index, className = '' }: CardProps & { categoryColor?: string }) {
  return (
    <article
      className={`card ${className}`}
      style={{ '--i': index } as React.CSSProperties}
      tabIndex={0}
      role="article"
      aria-label={`${card.title}`}
    >
      <div className="card-media">
        <img
          src={`/images/${card.image}`}
          alt=""
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          width={card.width}
          height={card.height}
          aria-hidden="true"
        />
      </div>
      <div className="card-content">
        <span className="card-category" style={{ backgroundColor: categoryColor || 'var(--primary)' } as React.CSSProperties}>
          {card.categoryId}
        </span>
        <h2>{card.title}</h2>
        <p>{card.text}</p>
        <footer>
          <small>
            <span>Fuente: {card.source || 'Desconocida'}</span>
          </small>
        </footer>
      </div>
    </article>
  );
}