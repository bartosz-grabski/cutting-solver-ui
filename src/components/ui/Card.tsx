import { type HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export function Card({ title, children, className = '', ...rest }: CardProps) {
  return (
    <div
      {...rest}
      className={`bg-white border border-gray-200 rounded-lg shadow-sm ${className}`}
    >
      {title && (
        <div className="px-4 py-2 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}
