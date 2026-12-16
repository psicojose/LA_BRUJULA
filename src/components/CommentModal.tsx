import { useEffect, useRef } from 'react';
import { Send, X, Heart, MessageSquare } from 'lucide-react';
import { formatTime } from '../utils/format';

interface Comment {
  id: string;
  text: string;
  timestamp: number;
  author: string;
}

interface CommentModalProps {
  cardId: string;
  comments: Array<{ id: string; text: string; timestamp: number; author: string }>;
  commentText: string;
  setCommentText: (text: string) => void;
  onAddComment: (cardId: string, text: string) => void;
  onClose: () => void;
}

export function CommentModal({
  cardId,
  comments,
  commentText,
  setCommentText,
  onAddComment,
  onClose,
}: CommentModalProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(cardId, commentText.trim());
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!modalRef.current) return null;

  const emptyComments = (
    <div className="empty-comments">
      <MessageSquare size={32} />
      <p>No hay comentarios aun</p>
      <span>Se el primero en comentar</span>
    </div>
  );

  const commentsList = (
    <>
      {comments.map((comment) => (
        <article key={comment.id} className="comment-item">
          <div className="comment-avatar">
            <span>{comment.author.charAt(0)}</span>
          </div>
          <div className="comment-content">
            <div className="comment-header">
              <span className="comment-author">{comment.author}</span>
              <span className="comment-time">{formatTime(comment.timestamp)}</span>
            </div>
            <p className="comment-text">{comment.text}</p>
            <div className="comment-actions">
              <button className="comment-action" aria-label="Like">
                <Heart size={16} />
              </button>
              <button className="comment-action" aria-label="Responder">
                <span>Responder</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </>
  );

  return (
    <div 
      className="comment-modal-backdrop" 
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="comments-title"
    >
      <div className="comment-modal" ref={modalRef}>
        <header className="modal-header">
          <h2 id="comments-title">Comentarios</h2>
          <button className="close-btn" onClick={onClose} aria-label="Cerrar">
            <X size={24} />
          </button>
        </header>

        <div className="comments-list">
          {comments.length === 0 ? (
            <div className="empty-comments">
              <MessageSquare size={32} />
              <p>No hay comentarios aun</p>
              <span>Se el primero en comentar</span>
            </div>
          ) : (
            comments.map((comment) => (
              <article key={comment.id} className="comment-item">
                <div className="comment-avatar">
                  <span>{comment.author.charAt(0)}</span>
                </div>
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-time">{formatTime(comment.timestamp)}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                  <div className="comment-actions">
                    <button className="comment-action" aria-label="Like">
                      <Heart size={16} />
                    </button>
                    <button className="comment-action" aria-label="Responder">
                      <span>Responder</span>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); }} className="comment-form">
          <div className="comment-input-wrapper">
            <textarea
              ref={(el) => { if (el) el.focus(); }}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Escribe un comentario..."
              rows={1}
              className="comment-input"
              disabled={!commentText.trim()}
            />
            <button 
              type="submit" 
              className="send-btn"
              disabled={!commentText.trim()}
              aria-label="Enviar comentario"
            >
              <Send size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}