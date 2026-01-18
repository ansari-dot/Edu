import React from 'react';
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  noPadding?: boolean;
}
export function Card({
  children,
  className = '',
  hover = false,
  noPadding = false,
  ...props
}: CardProps) {
  return <div className={`
        bg-white rounded-xl border border-gray-100 shadow-sm
        ${hover ? 'hover:shadow-md hover:-translate-y-1 transition-all duration-300' : ''}
        ${noPadding ? '' : 'p-6'}
        ${className}
      `} {...props}>
      {children}
    </div>;
}