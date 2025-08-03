import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Scroll velocity tracking
let lastScrollY = 0;
let scrollVelocity = 0;
let velocityTracker: number;

const trackScrollVelocity = () => {
  const currentScrollY = window.pageYOffset;
  scrollVelocity = Math.abs(currentScrollY - lastScrollY);
  lastScrollY = currentScrollY;

  // Smooth out velocity changes
  scrollVelocity *= 0.8;

  velocityTracker = requestAnimationFrame(trackScrollVelocity);
};

const getAdaptiveDuration = (baseDuration: number) => {
  // Fast scroll: reduce duration, slow scroll: keep base duration
  const velocityFactor = Math.min(scrollVelocity / 20, 1); // Normalize velocity
  const speedMultiplier = velocityFactor > 0.5 ? 0.4 + (0.6 * (1 - velocityFactor)) : 1;
  return baseDuration * speedMultiplier;
};

const getAdaptiveDelay = (baseDelay: number) => {
  const velocityFactor = Math.min(scrollVelocity / 20, 1);
  const delayMultiplier = velocityFactor > 0.5 ? 0.3 + (0.7 * (1 - velocityFactor)) : 1;
  return baseDelay * delayMultiplier;
};

export const initStoryScroll = () => {
  // Проверяем, не происходит ли смена языка
  const isLanguageChange = document.body.hasAttribute('data-language-changing');
  
  // Если смена языка, не убиваем существующие анимации
  if (!isLanguageChange) {
    // Kill all existing ScrollTriggers for clean slate
    ScrollTrigger.getAll().forEach(st => st.kill());
  }

  // Start velocity tracking
  if (velocityTracker) {
    cancelAnimationFrame(velocityTracker);
  }
  trackScrollVelocity();

  // Configure ScrollTrigger for better performance
  ScrollTrigger.config({
    limitCallbacks: true,
    syncInterval: 40
  });

  // Create sticky layers effect with depth animations
  const chapters = document.querySelectorAll('.chapter');
  chapters.forEach((chapter, index) => {
    const element = chapter as HTMLElement;

    // Make all chapters except the first one sticky
    if (index > 0) {
      // Set initial position
      gsap.set(element, {
        position: 'sticky',
        top: 0,
        zIndex: index + 10,
        background: 'var(--rich-black)'
      });

      // Create the overlay effect from bottom to top
      ScrollTrigger.create({
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => {
          gsap.fromTo(element, 
            {
              y: '100vh',
              opacity: 0,
              scale: 0.9
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.5,
              ease: 'power3.out'
            }
          );
        },
        onLeave: () => {
          gsap.to(element, {
            y: '-100vh',
            scale: 0.8,
            duration: 0.4,
            ease: 'power3.in'
          });
        },
        onEnterBack: () => {
          gsap.fromTo(element,
            {
              y: '-100vh',
              scale: 0.8
            },
            {
              y: 0,
              scale: 1,
              duration: 0.4,
              ease: 'power3.out'
            }
          );
        },
        onLeaveBack: () => {
          gsap.to(element, {
            y: '100vh',
            opacity: 0,
            scale: 0.9,
            duration: 0.5,
            ease: 'power3.in'
          });
        }
      });

      // Enhanced depth effect when overlapping
      ScrollTrigger.create({
        trigger: element,
        start: 'top 85%',
        end: 'top 15%',
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress;
          const prevChapter = chapters[index - 1] as HTMLElement;

          if (prevChapter) {
            // Dramatic scale down and darken effect with enhanced depth
            const scaleValue = 1 - (progress * 0.5); // Scale down to 50%
            const brightnessValue = 1 - (progress * 0.85); // Darken to 15%
            const blurValue = progress * 15; // Stronger blur effect
            const translateZ = -progress * 200; // Push into depth
            const rotateX = progress * 10; // Slight 3D rotation

            gsap.to(prevChapter, {
              scale: scaleValue,
              filter: `brightness(${brightnessValue}) blur(${blurValue}px)`,
              transform: `translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scaleValue})`,
              duration: 0.05,
              ease: 'power2.out'
            });
          }
        }
      });

    } else {
      // First chapter stays normal but gets covered by others
      gsap.set(element, {
        position: 'relative',
        zIndex: 1
      });
    }
  });

  // Optimized text reveals with adaptive timing
  const textReveals = document.querySelectorAll('.text-reveal');
  textReveals.forEach((el, index) => {
    const element = el as HTMLElement;
    element.style.opacity = '0';
    element.style.transform = 'translateY(40px)';
    element.style.filter = 'blur(10px)';

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        const adaptiveDuration = getAdaptiveDuration(0.8);
        const adaptiveDelay = getAdaptiveDelay(index * 0.1);

        gsap.to(el, {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: Math.max(adaptiveDuration, 0.3), // Minimum 0.3s
          delay: Math.max(adaptiveDelay, 0),
          ease: 'power2.out'
        });
      },
      once: true
    });
  });

  // Hero title animation
  const heroTitle = document.querySelector('#heroTitle');
  if (heroTitle) {
    const adaptiveDuration = Math.max(getAdaptiveDuration(1.0), 0.4);
    const adaptiveDelay = Math.max(getAdaptiveDelay(0.3), 0.1);

    gsap.fromTo(heroTitle,
      { 
        scale: 0.8,
        opacity: 0,
        y: 50
      },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: adaptiveDuration,
        ease: 'power3.out',
        delay: adaptiveDelay
      }
    );
  }

  // Floating elements parallax
  const floatingElements = document.querySelectorAll('.animate-float');
  floatingElements.forEach((el) => {
    gsap.to(el, {
      y: -100,
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  });

  // Project cards stagger animation
  const projectCards = document.querySelectorAll('.project-card');
  if (projectCards.length > 0) {
    ScrollTrigger.batch(projectCards, {
      onEnter: (elements) => {
        const adaptiveDuration = getAdaptiveDuration(0.6);
        const adaptiveStagger = getAdaptiveDelay(0.08);

        gsap.fromTo(elements,
          {
            opacity: 0,
            y: 60,
            scale: 0.9
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: Math.max(adaptiveDuration, 0.25),
            stagger: Math.max(adaptiveStagger, 0.03),
            ease: 'power2.out'
          }
        );
      },
      once: true,
      start: 'top 90%'
    });
  }

  // Timeline items animation for zigzag layout (when not in scroll mode)  
  const zigzagTimelineItems = document.querySelectorAll('.timeline-item');
  zigzagTimelineItems.forEach((item, index) => {
    const isEven = index % 2 === 1;

    // Only apply if not in the process chapter's special scroll mode
    if (!item.closest('#chapter4')) {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        onEnter: () => {
          const adaptiveDuration = getAdaptiveDuration(0.6);

          gsap.fromTo(item,
            {
              opacity: 0,
              x: isEven ? 100 : -100,
              scale: 0.9
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: Math.max(adaptiveDuration, 0.4),
              ease: 'power2.out'
            }
          );
        },
        once: true
      });
    }
  });

  // Counter animations
  const counters = document.querySelectorAll('[data-counter]');
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute('data-counter') || '0');

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 80%',
      onEnter: () => {
        const adaptiveDuration = getAdaptiveDuration(1.5);

        gsap.fromTo(counter,
          { textContent: 0 },
          {
            textContent: target,
            duration: Math.max(adaptiveDuration, 0.5),
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: function() {
              counter.textContent = Math.floor(this.targets()[0].textContent).toString();
            }
          }
        );
      },
      once: true
    });
  });

  // Smooth scroll progress indicator
  const scrollProgress = document.querySelector('.scroll-progress');
  if (scrollProgress) {
    gsap.fromTo(scrollProgress,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3
        }
      }
    );
  }

  // Refresh ScrollTrigger after all animations are set up
  ScrollTrigger.refresh();
};

// Clean up function
export const cleanupStoryScroll = () => {
  ScrollTrigger.getAll().forEach(st => st.kill());
  if (velocityTracker) {
    cancelAnimationFrame(velocityTracker);
  }
};