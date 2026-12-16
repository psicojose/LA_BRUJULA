import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Check, X, HelpCircle, ArrowUp, ArrowDown } from 'lucide-react';

interface Duda {
  id: string;
  question: string;
  answer: string | null;
  timestamp: number;
}

interface DudasViewProps {
  dudas: Duda[];
  onAddDuda: (text: string) => void;
  onAnswerDuda: (dudaId: string, answer: string) => void;
  newDuda: string;
  setNewDuda: (text: string) => void;
  showNewDuda: boolean;
  setShowNewDuda: (show: boolean) => void;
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

export function DudasView({
  dudas,
  onAddDuda,
  onAnswerDuda,
  newDuda,
  setNewDuda,
  showNewDuda,
  setShowNewDuda,
}: DudasViewProps) {
  const [expandedDuda, setExpandedDuda] = useState<string | null>(null);
  const [answeringDuda, setAnsweringDuda] = useState<string | null>(null);
  const [answerText, setAnswerText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmitDuda = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDuda.trim()) {
      onAddDuda(newDuda.trim());
    }
  };

  const handleSubmitAnswer = (dudaId: string) => {
    if (answerText.trim()) {
      onAnswerDuda(dudaId, answerText.trim());
      setAnsweringDuda(null);
      setAnswerText('');
    }
  };

  return (
    <div className="dudas-view">
      <div className="dudas-header">
        <div className="dudas-header-content">
          <div className="dudas-icon-wrapper" style={{ background: 'linear-gradient(135deg, #c084fc, #a855f7)' }}>
            <HelpCircle size={28} color="#fff" />
          </div>
          <div>
            <h2>Dudas</h2>
            <p className="subtitle">Pregunta lo que quieras, te respondemos</p>
          </div>
        </div>
      </div>

      {showNewDuda && (
        <form onSubmit={handleSubmitDuda} className="new-duda-form">
          <textarea
            ref={textareaRef}
            value={newDuda}
            onChange={(e) => setNewDuda(e.target.value)}
            placeholder="Que duda tienes? Escribela aqui..."
            rows={3}
            className="duda-input"
            autoFocus
          />
          <div className="form-actions">
            <button type="button" className="btn-ghost" onClick={() => setShowNewDuda(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={!newDuda.trim()}>
              <Send size={18} />
              <span>Enviar</span>
            </button>
          </div>
        </form>
      )}

      {!showNewDuda && (
        <button className="btn-add-duda" onClick={() => setShowNewDuda(true)}>
          <span className="plus-icon">+</span>
          <span>Hacer una pregunta</span>
        </button>
      )}

      <div className="dudas-list" role="list" aria-label="Lista de dudas">
        {dudas.length === 0 ? (
          <div className="empty-dudas">
            <div className="empty-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: '#3a3a3a' }}>
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4"/>
                <path d="M12 8h.01"/>
              </svg>
            </div>
            <h3>No hay dudas aun</h3>
            <p>Se el primero en preguntar algo</p>
            <button className="btn-primary" onClick={() => setShowNewDuda(true)}>
              <span>Preguntar</span>
            </button>
          </div>
        ) : (
          dudas.map((duda) => (
            <DudaCard
              key={duda.id}
              duda={duda}
              isExpanded={expandedDuda === duda.id}
              isAnswering={answeringDuda === duda.id}
              answerText={answerText}
              onToggleExpand={() => setExpandedDuda(expandedDuda === duda.id ? null : duda.id)}
              onStartAnswer={() => setAnsweringDuda(duda.id)}
              onCancelAnswer={() => { setAnsweringDuda(null); setAnswerText(''); }}
              onAnswerChange={(text) => setAnswerText(text)}
              onSubmitAnswer={() => handleSubmitAnswer(duda.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

interface DudaCardProps {
  duda: {
    id: string;
    question: string;
    answer: string | null;
    timestamp: number;
  };
  isExpanded: boolean;
  isAnswering: boolean;
  answerText: string;
  onToggleExpand: () => void;
  onStartAnswer: () => void;
  onCancelAnswer: () => void;
  onAnswerChange: (text: string) => void;
  onSubmitAnswer: () => void;
}

function DudaCard({ duda, isExpanded, isAnswering, answerText, onToggleExpand, onStartAnswer, onCancelAnswer, onAnswerChange, onSubmitAnswer }: DudaCardProps) {
  const [showFullQuestion, setShowFullQuestion] = useState(false);
  const questionRef = useRef<HTMLParagraphElement>(null);
  const [isQuestionTruncated, setIsQuestionTruncated] = useState(false);

  useEffect(() => {
    if (questionRef.current) {
      const lineHeight = 22.4;
      const maxHeight = lineHeight * 4;
      setIsQuestionTruncated(questionRef.current.scrollHeight > maxHeight + 4);
    }
  }, []);

  const displayQuestion = duda.question.length > 200 && !isExpanded 
    ? duda.question.slice(0, 200).trim() + '...'
    : duda.question;

  return (
    <article className={'duda-card ' + (isExpanded ? 'expanded' : '') + (duda.answer ? 'answered' : '')}>
      <div className="duda-header">
        <div className="duda-meta">
          <span className="duda-badge">Duda</span>
          <span className="duda-time">{formatTime(duda.timestamp)}</span>
        </div>
        <button 
          className="expand-toggle"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Colapsar' : 'Expandir'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={isExpanded ? "M18 15l-6-6-6 6" : "M6 9l6 6 6-6"} strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="duda-content">
        <p 
          ref={questionRef}
          className="duda-question"
          style={{
            WebkitLineClamp: isExpanded || !isQuestionTruncated ? 'unset' : 4,
            display: isExpanded || !isQuestionTruncated ? 'block' : '-webkit-box',
            WebkitBoxOrient: isExpanded || !isQuestionTruncated ? 'unset' : 'vertical',
            overflow: isExpanded || !isQuestionTruncated ? 'visible' : 'hidden',
          }}
        >
          {displayQuestion}
        </p>

        {isQuestionTruncated && !isExpanded && (
          <button className="expand-text-btn" onClick={() => setShowFullQuestion(true)}>
            Leer mas
          </button>
        )}
      </div>

      {duda.answer ? (
        <div className="duda-answer">
          <div className="answer-header">
            <span className="answer-badge">Respondida</span>
            <span className="answer-time">{formatTime(duda.timestamp)}</span>
          </div>
          <div className="answer-text">
            {duda.answer}
          </div>
        </div>
      ) : (
        <div className="duda-no-answer">
          {isAnswering ? (
            <form onSubmit={(e) => { e.preventDefault(); onSubmitAnswer(); }} className="answer-form">
              <textarea
                value={answerText}
                onChange={(e) => onAnswerChange(e.target.value)}
                placeholder="Escribe tu respuesta..."
                rows={3}
                className="answer-input"
                autoFocus
              />
              <div className="answer-actions">
                <button type="button" className="btn-ghost" onClick={onCancelAnswer}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary" disabled={!answerText.trim()}>
                  <Send size={16} />
                  <span>Responder</span>
                </button>
              </div>
            </form>
          ) : (
            <button className="btn-answer" onClick={onStartAnswer}>
              <MessageSquare size={18} />
              <span>Responder</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
}