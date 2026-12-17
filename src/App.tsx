import { useState, useEffect, useCallback } from 'react';
import { 
  Heart, MessageSquare, Send, Bookmark, Menu, 
  ChevronDown, ChevronUp, MoreHorizontal, 
  Search, Home, BookOpen, HelpCircle, 
  MessageCircle, Star, TrendingUp, Users, 
  Brain, Lightbulb, Compass, Settings,
  Plus, X, Eye, EyeOff, Calendar, Smartphone
} from 'lucide-react';
import { useContent } from './hooks/useContent';
import { SectionIcon } from './components/SectionIcon';
import { FeedCard } from './components/FeedCard';
import { SectionGrid } from './components/SectionGrid';
import { FeedView } from './components/FeedView';
import { DudasView } from './components/DudasView';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { LoadingScreen } from './components/LoadingScreen';
import { ErrorScreen } from './components/ErrorScreen';
import { CommentModal } from './components/CommentModal';
import { CalendarioView } from './components/CalendarioView';
import { UpdateBanner } from './components/UpdateBanner';
import './styles/theme.css';
import './index.css';

type View = 'home' | 'feed' | 'dudas' | 'calendario';
type SectionId = 'economia' | 'familia' | 'motivacion' | 'estudios' | 'vida-digital' | 'dudas';

interface Section {
  id: SectionId;
  name: string;
  icon: string;
  color: string;
  order: number;
}

interface Comment {
  id: string;
  cardId: string;
  text: string;
  timestamp: number;
  author: string;
}

interface Duda {
  id: string;
  question: string;
  answer: string | null;
  timestamp: number;
}

const SECTIONS: Section[] = [
  { id: 'economia', name: 'Economía', icon: 'economia.svg', color: '#12B886', order: 1 },
  { id: 'familia', name: 'Familia y amigos', icon: 'familia.svg', color: '#FF7A59', order: 2 },
  { id: 'motivacion', name: 'Motivación', icon: 'motivacion.svg', color: '#FFB020', order: 3 },
  { id: 'estudios', name: 'Estudios', icon: 'estudios.svg', color: '#7C8BFF', order: 4 },
  { id: 'vida-digital', name: 'Vida digital', icon: 'vida-digital.svg', color: '#F472B6', order: 5 },
  { id: 'dudas', name: 'Dudas', icon: 'HelpCircle', color: '#c084fc', order: 6 },
];

export default function App() {
  const { cards, loading, error } = useContent();
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedSection, setSelectedSection] = useState<SectionId | null>(null);
  const [showComments, setShowComments] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [likedCards, setLikedCards] = useState<Set<string>>(new Set());
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [dudas, setDudas] = useState<Duda[]>([]);
  const [newDuda, setNewDuda] = useState('');
  const [showNewDuda, setShowNewDuda] = useState(false);

  // Load persisted data
  useEffect(() => {
    try {
      const storedLikes = localStorage.getItem('brujula_likes');
      const storedComments = localStorage.getItem('brujula_comments');
      const storedDudas = localStorage.getItem('brujula_dudas');
      
      if (storedLikes) setLikedCards(new Set(JSON.parse(storedLikes)));
      if (storedComments) setComments(JSON.parse(storedComments));
      if (storedDudas) setDudas(JSON.parse(storedDudas));
    } catch (e) {
      console.warn('Failed to load persisted data', e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('brujula_likes', JSON.stringify([...likedCards]));
  }, [likedCards]);

  useEffect(() => {
    localStorage.setItem('brujula_comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('brujula_dudas', JSON.stringify(dudas));
  }, [dudas]);

  const toggleLike = useCallback((cardId: string) => {
    setLikedCards(prev => {
      const next = new Set(prev);
      if (next.has(cardId)) {
        next.delete(cardId);
      } else {
        next.add(cardId);
      }
      return next;
    });
  }, []);

  const addComment = useCallback((cardId: string, text: string) => {
    if (!text.trim()) return;
    const newComment: Comment = {
      id: `c_${Date.now()}`,
      cardId,
      text: text.trim(),
      timestamp: Date.now(),
      author: 'Tú',
    };
    setComments(prev => ({
      ...prev,
      [cardId]: [...(prev[cardId] || []), newComment],
    }));
    setCommentText('');
    setShowComments(null);
  }, []);

  const addDuda = useCallback((text: string) => {
    if (!text.trim()) return;
    const newDuda: Duda = {
      id: `d_${Date.now()}`,
      question: text.trim(),
      answer: null,
      timestamp: Date.now(),
    };
    setDudas(prev => [newDuda, ...prev]);
    setNewDuda('');
    setShowNewDuda(false);
  }, []);

  const answerDuda = useCallback((dudaId: string, answer: string) => {
    setDudas(prev => prev.map(d => 
      d.id === dudaId ? { ...d, answer: answer.trim() } : d
    ));
  }, []);

  const filteredCards = selectedSection 
    ? cards.filter(c => c.categoryId === selectedSection)
    : cards;

  const section = selectedSection ? SECTIONS.find(s => s.id === selectedSection) : null;

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen error={error} onRetry={() => window.location.reload()} />;

  const sectionColor = section?.color || '#7C4DFF';
  const isHome = currentView === 'home';

  return (
    <div className="app" style={{ '--accent': sectionColor } as React.CSSProperties}>
      <Header 
        title={isHome ? '' : (section?.name || 'Brújula Teen')}
        showBack={currentView !== 'home'}
        onBack={() => {
          setCurrentView('home');
          setSelectedSection(null);
        }}
        sectionColor={section?.color}
      />

      <main className="main" style={{ '--accent': sectionColor } as React.CSSProperties}>
        {currentView === 'home' && (
          <SectionGrid 
            sections={SECTIONS.filter(s => s.id !== 'dudas')}
            onSelect={sectionId => {
              setSelectedSection(sectionId as SectionId);
              setCurrentView(sectionId === 'dudas' ? 'dudas' : 'feed');
            }}
          />
        )}

        {currentView === 'feed' && section && (
          <FeedView
            section={section}
            cards={filteredCards}
            likedCards={likedCards}
            comments={comments}
            onLike={toggleLike}
            onComment={(cardId) => setShowComments(cardId)}
            showComments={showComments}
            commentText={commentText}
            setCommentText={setCommentText}
            onAddComment={addComment}
          />
        )}

        {currentView === 'dudas' && (
          <DudasView
            dudas={dudas}
            onAddDuda={addDuda}
            onAnswerDuda={answerDuda}
            newDuda={newDuda}
            setNewDuda={setNewDuda}
            showNewDuda={showNewDuda}
            setShowNewDuda={setShowNewDuda}
          />
        )}

        {currentView === 'calendario' && (
          <CalendarioView />
        )}
      </main>

      <BottomNav 
        currentView={currentView}
        onNavigate={setCurrentView}
        selectedSection={selectedSection}
        onSelectSection={(id) => setSelectedSection(id as SectionId | null)}
      />

      {showComments && (
        <CommentModal
          cardId={showComments}
          comments={comments[showComments] || []}
          commentText={commentText}
          setCommentText={setCommentText}
          onAddComment={addComment}
          onClose={() => setShowComments(null)}
        />
      )}
      <UpdateBanner />
    </div>
  );
}