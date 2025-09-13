import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export default function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
        {
          'bg-primary hover:bg-blue-600 text-white focus:ring-primary': variant === 'primary',
          'bg-dark-surface hover:bg-dark-surfaceHover text-dark-text border border-dark-border': variant === 'secondary',
          'border border-dark-border text-dark-text hover:bg-dark-surfaceHover': variant === 'outline',
          'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500': variant === 'destructive',
          'text-dark-textSecondary hover:text-dark-text hover:bg-dark-surfaceHover': variant === 'ghost',
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-4 py-2 text-sm': size === 'md',
          'px-6 py-3 text-base': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}