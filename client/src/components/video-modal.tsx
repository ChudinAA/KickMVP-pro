import { useState, useEffect } from 'react';
import { X, Play, Pause } from 'lucide-react';
import type { Project } from '@shared/schema';

interface VideoModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal = ({ project, isOpen, onClose }: VideoModalProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const togglePlay = () => {
    if (videoRef) {
      if (isPlaying) {
        videoRef.pause();
      } else {
        videoRef.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!isOpen || !project) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative w-full h-full max-w-7xl max-h-[90vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-[10000] p-2 bg-black/70 hover:bg-black/90 rounded-full transition-colors shadow-lg"
          data-testid="video-modal-close"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Video container */}
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-rich-black">
          <video
            ref={setVideoRef}
            src={project.videoUrl || ''}
            className="w-full h-full object-contain"
            controls={false}
            autoPlay
            loop
            muted
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            data-testid="video-player"
          />
          
          {/* Custom play/pause overlay */}
          <div 
            className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
            onClick={togglePlay}
          >
            <div className="p-4 bg-black/50 rounded-full backdrop-blur-sm">
              {isPlaying ? (
                <Pause className="w-12 h-12 text-white" />
              ) : (
                <Play className="w-12 h-12 text-white ml-1" />
              )}
            </div>
          </div>

          {/* Project info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
            <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-gray-300 mb-4 max-w-2xl">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech, index) => (
                <span 
                  key={index}
                  className={`px-3 py-1 text-sm rounded-full ${
                    index % 3 === 0 ? 'bg-electric/30 text-electric' :
                    index % 3 === 1 ? 'bg-amber/30 text-amber' :
                    'bg-green-500/30 text-green-400'
                  }`}
                >
                  {tech}
                </span>
              ))}
              <span className="px-3 py-1 bg-purple-500/30 text-purple-400 text-sm rounded-full">
                {project.timeSpent}h
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.features.map((feature, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 text-xs bg-white/10 text-gray-300 rounded"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};