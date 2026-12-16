import { FeedCard } from './FeedCard';

interface Section {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface CardData {
  id: string;
  categoryId: string;
  title: string;
  text: string;
  source?: string;
  image?: string;
  thumb?: string;
  width?: number;
  height?: number;
  order?: number;
  createdAt?: string;
}

interface FeedViewProps {
  section: {
    id: string;
    name: string;
    icon: string;
    color: string;
  };
  cards: Array<{
    id: string;
    categoryId: string;
    title: string;
    text: string;
    source?: string;
    image?: string;
    thumb?: string;
    width?: number;
    height?: number;
    order?: number;
    createdAt?: string;
  }>;
  likedCards: Set<string>;
  comments: Record<string, Array<{ id: string; text: string; timestamp: number; author: string }>>;
  onLike: (cardId: string) => void;
  onComment: (cardId: string) => void;
  showComments?: string | null;
  commentText?: string;
  setCommentText?: (text: string) => void;
  onAddComment?: (cardId: string, text: string) => void;
}

export function FeedView({
  section,
  cards,
  likedCards,
  comments,
  onLike,
  onComment,
  showComments,
  commentText,
  setCommentText,
  onAddComment,
}: FeedViewProps) {
  if (cards.length === 0) {
    return (
      <div className="empty-feed">
        <div className="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: '#3a3a3a' }}>
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <path d="M3 9h18"/>
            <path d="M9 21V9"/>
          </svg>
        </div>
        <h3>No hay tarjetas aún</h3>
        <p>Esta categoría está vacía. ¡Pronto habrá contenido!</p>
      </div>
    );
  }

  return (
    <div className="feed-view">
      <div className="feed-header">
        <div className="feed-header-content">
          <span 
            className="section-badge"
            style={{ background: `linear-gradient(135deg, ${section.color}, ${section.color}dd)` }}
          >
            {section.name}
          </span>
          <span className="card-count">{cards.length} tarjetas</span>
        </div>
      </div>

      <div className="feed-list" role="feed" aria-label={`Tarjetas de ${section.name}`}>
        {cards.map((card, index) => (
          <FeedCard
            key={card.id}
            card={card}
            sectionColor={section.color}
            isLiked={false} // TODO: conectar con likedCards
            comments={[]} // TODO: conectar con comments
            onLike={() => {}}
            onComment={() => {}}
            showComments={null}
            commentText=""
            setCommentText={() => {}}
            onAddComment={() => {}}
          />
        ))}
      </div>

      <div className="feed-end">
        <p>Has visto todo el contenido</p>
        <span className="end-icon">✨</span>
      </div>
    </div>
  );
}