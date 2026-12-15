import { useState, useCallback, useEffect, useRef } from 'react';
import { Card } from './Card';
import { CardDeckProps } from '../types';

export function CardDeck({ cards, categories, currentIndex, onNext, onPrev }: CardDeckProps & { categories: import('../types').Category[] }) {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = e.touches[0].clientX - touchStart;
    if (Math.abs(diff) > 10) {
      // visual feedback could go here
    }
  }, [touchStart]);

  const handleTouchEnd = useCallback(() => {
    setTouchStart(null);
  }, [touchStart]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); onNext(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); onPrev(); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onNext, onPrev]);

  const getCategoryColor = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.color || 'var(--primary)';
  };

  return (
    <div
      ref={deckRef}
      className="deck-container"
      role="region"
      aria-label="Mazo de tarjetas de conocimiento"
      aria-roledescription="carrusel"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="card-wrapper">
        <Card
          key={cards[currentIndex].id}
          card={cards[currentIndex]}
          index={0}
          categoryColor={getCategoryColor(cards[currentIndex].categoryId)}
        />
        <div className="card-stack" aria-hidden="true">
          {Array.from({ length: Math.min(3, cards.length - 1) }, (_, i) => {
            const nextIdx = (currentIndex + 1 + i) % cards.length;
            return (
              <Card
                key={cards[nextIdx].id}
                card={cards[nextIdx]}
                index={i + 1}
                categoryColor={getCategoryColor(cards[nextIdx].categoryId)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}