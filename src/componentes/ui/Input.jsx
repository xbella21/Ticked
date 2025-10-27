import React from 'react';

const Input = ({ 
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  name,
  id,
  className = '',
  error = '',
  icon: Icon,
  ...props 
}) => {
  const baseClasses = 'bg-transparent border-none outline-none w-full text-base text-gray-800';
  const containerClasses = `flex items-center bg-gray-100 rounded-lg px-4 py-3 mb-2 ${error ? 'border border-red-400' : ''}`;
  
  return (
    <div className="w-full">
      <div className={containerClasses}>
        {Icon && <Icon className="mr-3 text-blue-600" />}
        <input
          type={type}
          name={name}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-600 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default Input;
