import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'transparent';
}

export default function Card({ children, className, variant = 'default' }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-lg',
        {
          'bg-dark-surface border border-dark-border': variant === 'default',
          'bg-dark-surface border border-dark-border shadow-dark-card': variant === 'elevated',
          'bg-transparent': variant === 'transparent',
        },
        className
      )}
    >
      {children}
    </div>
  );
}