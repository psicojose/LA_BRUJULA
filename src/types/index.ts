export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  order: number;
}

export interface CardData {
  id: string;
  categoryId: string;
  title: string;
  text: string;
  source?: string;
  image: string;
  thumb: string;
  width: number;
  height: number;
  order: number;
  createdAt: string;
}

export interface ContentManifest {
  version: number;
  generatedAt: string;
  categories: Category[];
  cards: CardData[];
}

export interface CardProps {
  card: CardData;
  index: number;
  className?: string;
}

export interface CardDeckProps {
  cards: CardData[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
}

export interface InstallPromptProps {
  onInstall: () => Promise<boolean>;
}

export interface CategoryTabsProps {
  categories: Category[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}