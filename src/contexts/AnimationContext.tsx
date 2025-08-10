import React, { createContext, useContext, useEffect } from 'react';
// @ts-ignore
import * as anime from 'animejs';

interface AnimationContextType {
  animateIn: (selector: string, options?: any) => void;
  animateOnScroll: (selector: string, options?: any) => void;
  animateStagger: (selector: string, options?: any) => void;
  animateHover: (selector: string, options?: any) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
};

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const animateIn = (selector: string, options: any = {}) => {
    anime({
      targets: selector,
      translateY: [50, 0],
      opacity: [0, 1],
      scale: [0.9, 1],
      duration: 800,
      easing: 'easeOutCubic',
      ...options
    });
  };

  const animateOnScroll = (selector: string, options: any = {}) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          anime({
            targets: entry.target,
            translateY: [100, 0],
            opacity: [0, 1],
            scale: [0.8, 1],
            duration: 1000,
            easing: 'easeOutCubic',
            ...options
          });
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll(selector);
    elements.forEach(el => observer.observe(el));
  };

  const animateStagger = (selector: string, options: any = {}) => {
    anime({
      targets: selector,
      translateY: [50, 0],
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 800,
      delay: anime.stagger(150),
      easing: 'easeOutBack(1.7)',
      ...options
    });
  };

  const animateHover = (selector: string, options: any = {}) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        anime({
          targets: element,
          scale: 1.05,
          translateY: -5,
          duration: 300,
          easing: 'easeOutQuad',
          ...options
        });
      });

      element.addEventListener('mouseleave', () => {
        anime({
          targets: element,
          scale: 1,
          translateY: 0,
          duration: 300,
          easing: 'easeOutQuad'
        });
      });
    });
  };

  // Global page load animations
  useEffect(() => {
    // Animate page title
    anime({
      targets: '.page-title',
      translateX: [-100, 0],
      opacity: [0, 1],
      duration: 1200,
      easing: 'easeOutElastic(1, 0.5)',
      delay: 200
    });

    // Animate navigation
    anime({
      targets: '.nav-item',
      translateY: [-50, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(100),
      easing: 'easeOutBack(1.7)'
    });

    // Animate cards
    anime({
      targets: '.card',
      translateY: [100, 0],
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 1000,
      delay: anime.stagger(200),
      easing: 'easeOutCubic'
    });

    // Animate buttons
    anime({
      targets: '.btn',
      scale: [0, 1],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(100),
      easing: 'easeOutBack(1.7)'
    });

    // Animate progress bars
    anime({
      targets: '.progress-bar',
      width: [0, '100%'],
      duration: 2000,
      delay: anime.stagger(200),
      easing: 'easeOutQuart'
    });

    // Animate icons
    anime({
      targets: '.icon',
      rotate: [180, 0],
      scale: [0, 1],
      duration: 800,
      delay: anime.stagger(150),
      easing: 'easeOutBack(1.7)'
    });

  }, []);

  const value = {
    animateIn,
    animateOnScroll,
    animateStagger,
    animateHover
  };

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  );
};
