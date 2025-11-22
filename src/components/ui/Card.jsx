import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`px-4 py-3 sm:px-6 sm:py-4 border-b border-gray-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardTitle = ({ children, className = '', as: Component = 'h3', ...props }) => {
  return (
    <Component
      className={`text-lg sm:text-xl font-semibold text-gray-900 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

const CardContent = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`px-4 py-3 sm:px-6 sm:py-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Attach subcomponents
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Content = CardContent;

export default Card;
