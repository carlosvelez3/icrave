import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  const hoverClasses = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';

  return (
    <div className={`bg-amber-50/30 rounded-lg shadow-md p-6 transition-all duration-300 ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
}
