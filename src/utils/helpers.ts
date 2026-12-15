import type { CardData } from '../types';

/**
 * Fisher-Yates shuffle - inmutativo
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Obtiene una tarjeta aleatoria distinta a la actual
 */
export function getRandomCard(cards: CardData[], excludeIndex?: number): { card: CardData; index: number } {
  const availableIndices = cards
    .map((_, i) => i)
    .filter(i => i !== excludeIndex);
  
  const randomIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
  return { card: cards[randomIdx], index: randomIdx };
}

/**
 * Formatea fecha para mostrar
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
}

/**
 * Genera ID único simple
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

/**
 * Debounce para eventos
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Verifica si estamos en modo standalone (PWA instalada)
 */
export function isPWAInstalled(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches ||
         (window.navigator as any).standalone === true;
}

/**
 * Copia texto al portapapeles
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}