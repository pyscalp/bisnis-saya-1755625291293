import React from 'react';

const FormInput = ({ label, name, type = 'text', register, errors, className = '', ...props }) => {
  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={name} className="block text-text text-sm font-semibold mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name)}
          className={`shadow appearance-none border rounded w-full py-3 px-4 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 ${
            errors[name] ? 'border-red-500' : ''
          }`}
          rows="4"
          {...props}
        ></textarea>
      ) : (
        <input
          id={name}
          type={type}
          {...register(name)}
          className={`shadow appearance-none border rounded w-full py-3 px-4 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200 ${
            errors[name] ? 'border-red-500' : ''
          }`}
          {...props}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs italic mt-1">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FormInput;