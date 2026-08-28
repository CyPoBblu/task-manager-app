import React, { useState, useRef, useEffect } from 'react';
import styles from './MultiSelect.module.css';

function MultiSelect({
  id,
  label,
  options = [],
  value = [],
  onChange,
  placeholder = 'Выберите...',
  error,
  disabled = false,
  className = '',
  ...rest
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);
  
  const selectId = id || `multiselect-${Math.random().toString(36).substring(2, 9)}`;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (optionValue) => {
    if (disabled) return;
    
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    
    onChange(newValue);
  };

  const removeOption = (optionValue, e) => {
    e.stopPropagation();
    toggleOption(optionValue);
  };

  const getOptionLabel = (optionValue) => {
    const option = options.find(opt => opt.value === optionValue);
    return option ? option.label : optionValue;
  };

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedLabels = value.map(getOptionLabel);

  return (
    <div className={`${styles.multiselectGroup} ${className}`} ref={containerRef}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      
      <div className={styles.multiselectContainer}>
        <div
          className={`${styles.multiselect} ${error ? styles.error : ''} ${disabled ? styles.disabled : ''}`}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`${selectId}-dropdown`}
          aria-haspopup="listbox"
          aria-invalid={!!error}
        >
          <div className={styles.selectedValues}>
            {selectedLabels.length > 0 ? (
              selectedLabels.map((label, index) => (
                <span key={index} className={styles.tag}>
                  {label}
                  {!disabled && (
                    <button
                      type="button"
                      className={styles.tagRemove}
                      onClick={(e) => removeOption(value[index], e)}
                      aria-label={`Удалить ${label}`}
                    >
                      ×
                    </button>
                  )}
                </span>
              ))
            ) : (
              <span className={styles.placeholder}>{placeholder}</span>
            )}
          </div>
          <span className={styles.arrow}>▼</span>
        </div>
        
        {isOpen && !disabled && (
          <div 
            id={`${selectId}-dropdown`}
            className={styles.dropdown} 
            role="listbox"
          >
            <input
              type="text"
              className={styles.search}
              placeholder="Поиск..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className={styles.optionsList}>
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <div
                    key={option.value}
                    className={`${styles.option} ${value.includes(option.value) ? styles.selected : ''}`}
                    onClick={() => toggleOption(option.value)}
                    role="option"
                    aria-selected={value.includes(option.value)}
                  >
                    <input
                      type="checkbox"
                      checked={value.includes(option.value)}
                      readOnly
                      className={styles.checkbox}
                    />
                    {option.label}
                  </div>
                ))
              ) : (
                <div className={styles.noOptions}>Нет доступных опций</div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {error && (
        <div className={styles.errorMessage} role="alert">
          <span className={styles.errorIcon}>⚠</span>
          {error}
        </div>
      )}
    </div>
  );
}

export default MultiSelect;