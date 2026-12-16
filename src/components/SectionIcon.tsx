import { forwardRef } from 'react';
import { TrendingUp, Users, Lightbulb, Brain, HelpCircle, Search, BookOpen, Star, TrendingUp as TrendingUpIcon, Users as UsersIcon, Lightbulb as LightbulbIcon, Brain as BrainIcon, HelpCircle as HelpCircleIcon } from 'lucide-react';

const ICON_COMPONENTS: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  TrendingUp,
  Users,
  Lightbulb,
  Brain,
  HelpCircle,
  Search,
  BookOpen,
  Star,
};

interface SectionIconProps {
  name: string;
  color: string;
  size?: number;
  className?: string;
  onClick?: () => void;
  'aria-label'?: string;
}

export const SectionIcon = forwardRef<HTMLButtonElement, SectionIconProps>(
  ({ name, color, size = 56, className = '', onClick, 'aria-label': ariaLabel }, ref) => {
    const IconComponent = ICON_COMPONENTS[name] || HelpCircle;
    
    return (
      <button
        ref={ref}
        className={`section-icon-btn ${className}`}
        onClick={onClick}
        aria-label={ariaLabel || name}
        style={{
          '--icon-color': color,
          width: size,
          height: size,
        } as React.CSSProperties}
      >
        <span className="icon-wrapper">
          <IconComponent size={size * 0.5} color={color} />
        </span>
      </button>
    );
  }
);

SectionIcon.displayName = 'SectionIcon';