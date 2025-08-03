import { LucideIcon } from 'lucide-react';

interface TimelineItemProps {
  step: number;
  title: string;
  description: string;
  icons: React.ComponentType<any>[];
  isRight?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  step,
  title,
  description,
  icons,
  isRight = false,
  className = '',
  style = {}
}) => {
  return (
    <div 
      className={`timeline-item relative w-full max-w-md mx-auto mb-16 ${
        isRight ? 'md:ml-auto md:mr-0 md:text-right' : 'md:mr-auto md:ml-0 md:text-left'
      } ${className}`}
      style={style}
    >
      <div className="glass-effect timeline-content-hover rounded-xl p-6 w-full">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-electric to-amber rounded-full flex items-center justify-center timeline-icon-pulse mr-4">
            <span className="text-white font-bold">{step}</span>
          </div>
          <div className="flex-1">
            <h3 className={`text-2xl font-bold mb-1 ${isRight ? 'text-amber' : 'text-electric'}`}>
              {title}
            </h3>
          </div>
        </div>

        <p className="text-gray-300 mb-4">{description}</p>

        <div className="flex space-x-2">
          {icons.map((Icon, index) => (
            <div 
              key={index}
              className="transition-transform duration-300 hover:scale-125"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Icon 
                className={`w-6 h-6 ${
                  index % 3 === 0 ? (isRight ? 'text-electric' : 'text-amber') :
                  index % 3 === 1 ? (isRight ? 'text-amber' : 'text-electric') :
                  isRight ? 'text-purple-400' : 'text-green-400'
                }`} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};