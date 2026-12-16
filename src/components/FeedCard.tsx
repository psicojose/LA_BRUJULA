import { useState, useRef, useEffect } from 'react';
import { 
  Heart, MessageSquare, Send, Bookmark, MoreHorizontal,
  ChevronDown, ChevronUp, Clock, Tag, ExternalLink
} from 'lucide-react';
import { formatTime } from '../utils/format';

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

interface FeedCardProps {
  card: CardData;
  sectionColor: string;
  isLiked: boolean;
  comments: Array<{
    id: string;
    text: string;
    timestamp: number;
    author: string;
  }>;
  onLike: (cardId: string) => void;
  onComment: (cardId: string) => void;
  showComments?: string | null;
  commentText?: string;
  setCommentText?: (text: string) => void;
  onAddComment?: (cardId: string, text: string) => void;
}

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'ahora';
  if (minutes < 60) return minutes + 'm';
  if (hours < 24) return hours + 'h';
  if (days < 7) return days + 'd';
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

function getCategoryLabel(categoryId: string): string {
  const labels: Record<string, string> = {
    economia: 'Economía',
    familia: 'Familia',
    motivacion: 'Motivación',
    estudios: 'Estudios',
  };
  return labels[categoryId] || categoryId;
}

function getCategoryColor(categoryId: string): string {
  const colors: Record<string, string> = {
    economia: '#00d4aa',
    familia: '#ff6b6b',
    motivacion: '#ffd93d',
    estudios: '#6bcbff',
  };
  return colors[categoryId] || '#ff2d55';
}

export function FeedCard({
  card,
  sectionColor,
  isLiked,
  comments,
  onLike,
  onComment,
  showComments,
  commentText,
  setCommentText,
  onAddComment,
}: FeedCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    if (textRef.current) {
      const lineHeight = 22.4;
      const maxHeight = lineHeight * 3;
      setIsTruncated(textRef.current.scrollHeight > maxHeight + 4);
    }
  }, []);

  const displayText = expanded || !isTruncated 
    ? card.text 
    : card.text.length > 180 
      ? card.text.slice(0, 180).trim() + '...'
      : card.text;

  const categoryLabel = card.categoryId === 'economia' ? 'Economía' :
                        card.categoryId === 'familia' ? 'Familia' :
                        card.categoryId === 'motivacion' ? 'Motivación' :
                        card.categoryId === 'estudios' ? 'Estudios' : card.categoryId;
  const categoryColor = getCategoryColor(card.categoryId);
  const commentCount = comments.length;

  return (
    <article className="feed-card" style={{ '--accent': sectionColor } as React.CSSProperties}>
      <div className="card-header">
        <span 
          className="category-badge" 
          style={{ 
            background: 'linear-gradient(135deg, ' + categoryColor + ', ' + categoryColor + 'dd)',
            borderColor: categoryColor,
          } as React.CSSProperties}
        >
          {categoryLabel}
        </span>
        <span className="card-time">{formatTime(parseInt(card.createdAt || Date.now().toString()))}</span>
      </div>

      {card.image && (
        <div className="card-image-wrapper">
          <img 
            src={'/images/' + card.image} 
            alt=""
            className="card-image"
            loading="lazy"
            decoding="async"
          />
        </div>
      )}

      <div className="card-content" style={{ '--accent': sectionColor } as React.CSSProperties}>
        <h3 className="card-title">{card.title}</h3>
        
        <p 
          ref={textRef}
          className="card-text"
          style={{
            WebkitLineClamp: expanded || !isTruncated ? 'unset' : 3,
            display: expanded || !isTruncated ? 'block' : '-webkit-box',
            WebkitBoxOrient: expanded || !isTruncated ? 'unset' : 'vertical',
            overflow: expanded || !isTruncated ? 'visible' : 'hidden',
          }}
        >
          {displayText}
        </p>

        {isTruncated && (
          <button 
            className="expand-btn"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Ver menos' : 'Ver más'}
          >
            {expanded ? (
              <>
                <span>Ver menos</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            ) : (
              <>
                <span>Ver más</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
          </button>
        )}

        {card.source && (
          <div className="card-source">
            <ExternalLink size={12} />
            <span>{card.source}</span>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button 
          className={'action-btn like-btn ' + (isLiked ? 'liked' : '')}
          onClick={() => onLike(card.id)}
          aria-label={isLiked ? 'Quitar like' : 'Dar like'}
          aria-pressed={isLiked}
        >
          <Heart 
            size={22} 
            className={isLiked ? 'filled' : ''}
            fill={isLiked ? '#ff2d55' : 'none'}
            stroke={isLiked ? '#ff2d55' : '#fff'}
            strokeWidth={isLiked ? 0 : 2}
          />
          <span className="action-count">{0}</span>
        </button>

        <button 
          className="action-btn comment-btn"
          onClick={() => window.dispatchEvent(new CustomEvent('open-comments', { detail: { cardId: 'card-' + card.id } }))}
          aria-label={'Comentarios (' + commentCount + ')'}
        >
          <MessageSquare size={22} />
          <span className="action-count">{commentCount}</span>
        </button>

        <button className="action-btn share-btn" aria-label="Compartir">
          <Send size={22} />
        </button>

        <button className="action-btn save-btn" aria-label="Guardar">
          <Bookmark size={22} />
        </button>
      </div>

      {comments.length > 0 && (
        <div className="comments-preview" style={{ '--accent': sectionColor } as React.CSSProperties}>
          <div className="preview-comments">
            {comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="preview-comment">
                <span className="comment-author">{comment.author}</span>
                <span className="comment-text">{comment.text}</span>
              </div>
            ))}
            {comments.length > 2 && (
              <button 
                className="view-all-comments"
                onClick={(e) => {
                  e.stopPropagation();
                  window.dispatchEvent(new CustomEvent('open-comments', { detail: { cardId: 'card-' + card.id } }));
                }}
              >
                Ver los {comments.length - 2} comentarios restantes
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}