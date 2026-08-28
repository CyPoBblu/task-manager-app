import React from 'react';
import './Textarea.module.css';

function Textarea({
  id,
  label,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  readOnly = false,
  rows = 4,
  className = '',
  ...rest
}) {
  const textareaId = id || `textarea-${Math.random().toString(36).substring(2, 9)}`;
  
  return (
    <div className={`textareaGroup ${className}`}>
      {label && (
        <label htmlFor={textareaId} className="label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      
      <textarea
        id={textareaId}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        rows={rows}
        className={`textarea ${error ? 'error' : ''} ${readOnly ? 'readonly' : ''}`}
        aria-invalid={!!error}
        aria-required={required}
        {...rest}
      />
      
      {error && (
        <div className="errorMessage" role="alert">
          <span className="errorIcon">⚠</span>
          {error}
        </div>
      )}
    </div>
  );
}

export default Textarea;