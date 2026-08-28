import React from 'react';
import './Select.module.css';

function Select({
  id,
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Выберите...',
  error,
  required = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const selectId = id || `select-${Math.random().toString(36).substring(2, 9)}`;
  
  return (
    <div className={`selectGroup ${className}`}>
      {label && (
        <label htmlFor={selectId} className="label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      
      <select
        id={selectId}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`select ${error ? 'error' : ''}`}
        aria-invalid={!!error}
        aria-required={required}
        {...rest}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <div className="errorMessage" role="alert">
          <span className="errorIcon">⚠</span>
          {error}
        </div>
      )}
    </div>
  );
}

export default Select;