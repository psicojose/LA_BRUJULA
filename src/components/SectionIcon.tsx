import { forwardRef } from 'react';
import { 
  TrendingUp, Users, Lightbulb, Brain, HelpCircle, 
  Search, BookOpen, Star 
} from 'lucide-react';

const ICON_COMPONENTS: Record<string, React.ForwardRefExoticComponent<
  Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
  } & React.RefAttributes<SVGSVGElement>
>> = {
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
  children?: React.ReactNode;
}

export const SectionIcon = forwardRef<HTMLButtonElement, SectionIconProps>(
  ({ name, color, size = 56, className = '', onClick, 'aria-label': ariaLabel, children }, ref) => {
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
        {children && <span className="section-icon-label">{children}</span>}
      </button>
    );
  }
);

SectionIcon.displayName = 'SectionIcon';