import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hoverable = false }) => {
  return (
    <div className={`bg-white p-lg rounded-xl shadow-low ${hoverable ? 'card-hover cursor-pointer' : ''} ${className}`}>
      {children}
    </div>
  );
};
