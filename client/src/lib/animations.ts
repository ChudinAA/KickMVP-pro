import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Scroll velocity helpers
let currentScrollVelocity = 0;
let lastScrollPosition = 0;

const updateScrollVelocity = () => {
  const currentPosition = window.pageYOffset;
  currentScrollVelocity = Math.abs(currentPosition - lastScrollPosition);
  lastScrollPosition = currentPosition;
  currentScrollVelocity *= 0.9; // Smooth dampening
};

const getResponsiveDuration = (baseDuration: number) => {
  const velocityFactor = Math.min(currentScrollVelocity / 15, 1);
  const speedMultiplier = velocityFactor > 0.3 ? 0.5 + (0.5 * (1 - velocityFactor)) : 1;
  return Math.max(baseDuration * speedMultiplier, 0.2);
};

const getResponsiveDelay = (baseDelay: number) => {
  const velocityFactor = Math.min(currentScrollVelocity / 15, 1);
  const delayMultiplier = velocityFactor > 0.3 ? 0.4 + (0.6 * (1 - velocityFactor)) : 1;
  return baseDelay * delayMultiplier;
};

export const initScrollAnimations = () => {
  // Start velocity tracking
  window.addEventListener('scroll', updateScrollVelocity);
  // Text reveal animations - optimized for performance
  gsap.utils.toArray('.text-reveal').forEach((element: any, index: number) => {
    ScrollTrigger.create({
      trigger: element,
      start: "top 85%",
      onEnter: () => {
        const responsiveDuration = getResponsiveDuration(0.8);
        const responsiveDelay = getResponsiveDelay(index * 0.05);
        
        gsap.fromTo(element, 
          { 
            opacity: 0, 
            transform: 'translateY(30px)'
          },
          {
            opacity: 1,
            transform: 'translateY(0)',
            duration: responsiveDuration,
            delay: responsiveDelay,
            ease: "power2.out"
          }
        );
      },
      once: true
    });
  });

  // Timeline animations - optimized
  gsap.utils.toArray('.timeline-item').forEach((element: any, index: number) => {
    gsap.fromTo(element,
      { 
        opacity: 0, 
        transform: 'translateX(-50px)'
      },
      {
        opacity: 1,
        transform: 'translateX(0)',
        duration: 0.6,
        delay: index * 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true
        }
      }
    );
  });

  // Project cards animations - simplified
  gsap.utils.toArray('.project-card').forEach((element: any, index: number) => {
    gsap.fromTo(element,
      { 
        opacity: 0, 
        transform: 'translateY(40px)'
      },
      {
        opacity: 1,
        transform: 'translateY(0)',
        duration: 0.6,
        delay: index * 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          toggleActions: "play none none none",
          once: true
        }
      }
    );
  });

  // Counter animations
  const animateCounter = (element: HTMLElement, target: number) => {
    gsap.fromTo(element,
      { textContent: 0 },
      {
        textContent: target,
        duration: 1.5,
        ease: "power2.out",
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  };

  // Removed heavy morphing background parallax for better performance

  return { animateCounter };
};

export const initHeroAnimations = () => {
  const tl = gsap.timeline({ delay: 0.5 });
  
  tl.fromTo('#heroTitle',
    { opacity: 0, y: 50, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "power2.out" }
  )
  .fromTo('#heroSubtitle',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
    "-=0.8"
  )
  .fromTo('#heroActions',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
    "-=0.5"
  );

  return tl;
};

export const morphText = (element: HTMLElement, texts: string[], interval: number = 3000) => {
  let currentIndex = 0;
  
  const morph = () => {
    gsap.to(element, {
      duration: 0.5,
      opacity: 0,
      y: -20,
      ease: "power2.inOut",
      onComplete: () => {
        currentIndex = (currentIndex + 1) % texts.length;
        element.textContent = texts[currentIndex];
        gsap.to(element, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.inOut"
        });
      }
    });
  };

  const intervalId = setInterval(morph, interval);
  return () => clearInterval(intervalId);
};

export const createParticleAnimation = (container: HTMLElement) => {
  const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(particle);
    
    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    }, 30000);
  };

  const interval = setInterval(createParticle, 8000); // Further reduced frequency
  
  // Create fewer initial particles
  for (let i = 0; i < 2; i++) {
    setTimeout(createParticle, i * 3000);
  }

  return () => clearInterval(interval);
};
