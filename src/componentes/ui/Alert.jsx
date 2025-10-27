import React from 'react';

const Alert = ({ 
  type = 'error', 
  message, 
  className = '',
  onClose,
  ...props 
}) => {
  if (!message) return null;
  
  const baseClasses = 'p-3 rounded border text-sm';
  
  const variants = {
    error: 'bg-red-100 border-red-400 text-red-700',
    success: 'bg-green-100 border-green-400 text-green-700',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
    info: 'bg-blue-100 border-blue-400 text-blue-700'
  };
  
  const classes = `${baseClasses} ${variants[type]} ${className}`;
  
  return (
    <div className={classes} {...props}>
      <div className="flex justify-between items-center">
        <span>{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-2 text-current opacity-70 hover:opacity-100"
            aria-label="Cerrar alerta"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
