import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectCard } from '@/components/project-card';
import { VideoModal } from '@/components/video-modal';
import { initStoryScroll } from '@/lib/scroll-story';
import type { Project } from '@shared/schema';
import { FloatingBubbles } from '@/components/floating-bubbles';
import { ParticleSystem } from '@/components/particle-system';
import { useIsMobile } from '@/hooks/use-mobile';
import { useLanguage } from '@/hooks/use-language';
import { gsap } from 'gsap';

export const PortfolioChapter = () => {
  const { language } = useLanguage();
  const { data: projects, isLoading, error } = useQuery<Project[]>({
    queryKey: ['projects', language],
    queryFn: async () => {
      const response = await fetch(`/api/projects?lang=${language}`);
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }
      return response.json();
    }
  });

  const isMobile = useIsMobile();
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Re-initialize animations when data loads
  useEffect(() => {
    if (projects && !isLoading) {
      console.log('Projects loaded:', projects.length, 'projects');
      setTimeout(() => {
        initStoryScroll();
      }, 100);
    }
  }, [projects, isLoading]);

  const projectsPerPage = isMobile ? 1 : 3;
  const totalPages = projects && projects.length > 0 ? Math.ceil(projects.length / projectsPerPage) : 1;

  const animatePageChange = (newPage: number) => {
    if (isAnimating) return;

    setIsAnimating(true);
    const container = document.querySelector('.carousel-container');

    if (container) {
      const currentCards = container.querySelectorAll('.project-card-float');

      // First phase: fade out current cards
      gsap.to(currentCards, {
        opacity: 0,
        y: -40,
        scale: 0.9,
        duration: 0.4,
        ease: 'power2.inOut',
        stagger: 0.08,
        onComplete: () => {
          // Change page after fade out is complete
          setCurrentPage(newPage);

          // Immediately hide all cards to prevent flicker
          requestAnimationFrame(() => {
            const allCards = container.querySelectorAll('.project-card-float');
            gsap.set(allCards, {
              opacity: 0,
              y: 40,
              scale: 0.9
            });

            // Wait for next frame to ensure DOM is updated
            requestAnimationFrame(() => {
              const newCards = container.querySelectorAll('.project-card-float');

              // Second phase: fade in new cards
              gsap.to(newCards, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.4,
                ease: 'power2.inOut',
                stagger: 0.08,
                onComplete: () => {
                  setIsAnimating(false);
                }
              });
            });
          });
        }
      });
    }
  };

  const handleNext = () => {
    if (projects && projects.length > projectsPerPage && !isAnimating) {
      const newPage = (currentPage + 1) % totalPages;
      animatePageChange(newPage);
    }
  };

  const handlePrev = () => {
    if (projects && projects.length > projectsPerPage && !isAnimating) {
      const newPage = (currentPage - 1 + totalPages) % totalPages;
      animatePageChange(newPage);
    }
  };

  const handleVideoClick = (project: Project) => {
    setSelectedProject(project);
    setIsVideoModalOpen(true);
  };

  const getCurrentPageProjects = () => {
    if (!projects || projects.length === 0) return [];

    const startIndex = currentPage * projectsPerPage;
    const endIndex = startIndex + projectsPerPage;
    return projects.slice(startIndex, endIndex);
  };

  // Touch handlers for swipe functionality
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  if (isLoading) {
    return (
      <section id="chapter3" className="chapter bg-gradient-to-b from-charcoal to-rich-black relative py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-xl text-gray-400">{t.portfolioLoading}</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="chapter3" className="chapter bg-gradient-to-b from-charcoal to-rich-black relative py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-xl text-red-400">{t.portfolioError}</div>
        </div>
      </section>
    );
  }

  const currentProjects = getCurrentPageProjects();

  return (
    <section id="chapter3" className="chapter bg-gradient-to-b from-charcoal to-rich-black relative py-20 overflow-hidden">
      <ParticleSystem />
      <FloatingBubbles count={8} className="opacity-90" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 text-reveal px-4" data-testid="portfolio-title">
            <span className="gradient-text">
              {t.portfolioTitle}
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto text-reveal px-4 leading-relaxed">
            {t.portfolioSubtitle}
          </p>
        </div>

        {/* Portfolio Carousel */}
        <div className="relative">
          {/* Desktop Navigation arrows */}
          {projects && projects.length > projectsPerPage && !isMobile && (
            <>
              <button
                onClick={handlePrev}
                disabled={isAnimating}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-electric/20 hover:bg-electric/40 rounded-full transition-colors backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="carousel-prev"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <button
                onClick={handleNext}
                disabled={isAnimating}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-electric/20 hover:bg-electric/40 rounded-full transition-colors backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="carousel-next"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </>
          )}

          {/* Mobile Navigation arrows - above carousel */}
          {projects && projects.length > projectsPerPage && isMobile && (
            <div className="flex justify-center items-center space-x-4 mt-1 mb-1">
              <button
                onClick={handlePrev}
                disabled={isAnimating}
                className="p-3 bg-electric/20 hover:bg-electric/40 rounded-full transition-colors backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="carousel-prev-mobile"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <span className="px-4 py-2 text-white/70 text-sm">
                {currentPage + 1} {t.portfolioPagination} {totalPages}
              </span>

              <button
                onClick={handleNext}
                disabled={isAnimating}
                className="p-3 bg-electric/20 hover:bg-electric/40 rounded-full transition-colors backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="carousel-next-mobile"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          )}

          {/* Carousel container */}
          <div 
            className="carousel-container mx-0 md:mx-12 py-4 md:py-8"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className={`grid gap-6 px-3 ${isMobile ? 'grid-cols-1 place-items-center' : 'grid-cols-1 md:grid-cols-3'}`}>
              {currentProjects.map((project) => (
                <div 
                  key={`page-${currentPage}-project-${project.id}`} 
                  className={`project-card-float ${isMobile ? 'w-full max-w-sm' : ''}`}
                >
                  <ProjectCard 
                    project={project} 
                    onVideoClick={() => handleVideoClick(project)}
                  />
                </div>
              ))}

              {/* Fill empty slots if needed - только для десктопа */}
              {!isMobile && currentProjects.length < projectsPerPage && 
                Array.from({ length: projectsPerPage - currentProjects.length }).map((_, index) => (
                  <div key={`empty-${index}`} className="invisible">
                    <div className="h-96"></div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>

        {(!projects || projects.length === 0) && (
          <div className="text-center text-gray-400">
            <p>{t.portfolioUnavailable}</p>
          </div>
        )}
      </div>

      {/* Video Modal */}
      <VideoModal
        project={selectedProject}
        isOpen={isVideoModalOpen}
        onClose={() => {
          setIsVideoModalOpen(false);
          setSelectedProject(null);
        }}
      />
    </section>
  );
};