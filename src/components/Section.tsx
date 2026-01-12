import { ReactNode } from 'react';
import ScrollReveal from './ScrollReveal';

type AnimationType = 'fade' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'scale' | 'none';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'cream' | 'light' | 'dark-brown';
  padding?: 'sm' | 'md' | 'lg';
  backgroundImage?: string;
  overlayOpacity?: number;
  animation?: AnimationType;
  animationDelay?: number;
}

export default function Section({
  children,
  className = '',
  background = 'white',
  padding = 'lg',
  backgroundImage,
  overlayOpacity = 0.85,
  animation = 'none',
  animationDelay = 0
}: SectionProps) {
  const bgClasses = {
    white: 'bg-stone-50',
    cream: 'bg-amber-50',
    light: 'bg-stone-100',
    'dark-brown': 'bg-stone-800'
  };

  const paddingClasses = {
    sm: 'py-8 md:py-12',
    md: 'py-12 md:py-16',
    lg: 'py-16 md:py-24'
  };

  const content = animation !== 'none' ? (
    <ScrollReveal animation={animation} delay={animationDelay}>
      {children}
    </ScrollReveal>
  ) : children;

  if (backgroundImage) {
    return (
      <section className={`relative ${paddingClasses[padding]} ${className}`}>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
        <div
          className={`absolute inset-0 ${bgClasses[background]}`}
          style={{ opacity: overlayOpacity }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {content}
        </div>
      </section>
    );
  }

  return (
    <section className={`${bgClasses[background]} ${paddingClasses[padding]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
