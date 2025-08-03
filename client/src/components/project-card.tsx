import { useState } from 'react';
import { Play, ExternalLink, Github } from 'lucide-react';
import type { Project } from '@shared/schema';

interface ProjectCardProps {
  project: Project;
  onVideoClick?: () => void;
}

export const ProjectCard = ({ project, onVideoClick }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="project-card project-card-float project-card-enhanced rounded-2xl p-6 liquid-transition"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`project-card-${project.id}`}
    >
      <div 
        className="relative mb-6 rounded-xl overflow-hidden cursor-pointer"
        onClick={onVideoClick}
      >
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-300"
          style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`p-3 bg-electric/80 rounded-full backdrop-blur-sm transition-all duration-300 ${
            isHovered ? 'scale-110 bg-electric' : 'scale-100'
          }`}>
            <Play className="w-8 h-8 text-white ml-1" />
          </div>
        </div>
      </div>
      
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-gray-400 text-sm mb-3 line-clamp-2">{project.description}</p>
      <div className="text-xs text-amber mb-3 font-medium">{project.category}</div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 3).map((tech, index) => (
          <span 
            key={index}
            className={`px-3 py-1 text-sm rounded-full ${
              index % 3 === 0 ? 'bg-electric/20 text-electric' :
              index % 3 === 1 ? 'bg-amber/20 text-amber' :
              'bg-green-500/20 text-green-400'
            }`}
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 3 && (
          <span className="px-3 py-1 bg-gray-600/20 text-gray-400 text-sm rounded-full">
            +{project.technologies.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};
