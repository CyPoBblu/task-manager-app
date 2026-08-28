import React from 'react';
import styles from './Input.module.css';

/**
 * @typedef {Object} InputProps
 * @property {string} id - ID поля
 * @property {string} label - Подпись поля
 * @property {string} type - Тип поля (text, password, email, number, date)
 * @property {string} placeholder - Плейсхолдер
 * @property {string} value - Значение
 * @property {function} onChange - Обработчик изменения
 * @property {string} error - Ошибка валидации
 * @property {boolean} required - Обязательное поле
 * @property {boolean} readOnly - Только для чтения
 * @property {boolean} disabled - Отключено
 * @property {string} className - Дополнительные CSS классы
 * @property {Object} rest - Остальные пропсы
 */

/**
 * Переиспользуемый компонент поля ввода
 * @param {InputProps} props
 * @returns {JSX.Element}
 */
function Input({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  readOnly = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
  
  return (
    <div className={`${styles.inputGroup} ${className}`}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        disabled={disabled}
        className={`${styles.input} ${error ? styles.error : ''} ${readOnly ? styles.readonly : ''}`}
        aria-invalid={!!error}
        aria-required={required}
        {...rest}
      />
      
      {error && (
        <div className={styles.errorMessage} role="alert">
          <span className={styles.errorIcon}>⚠</span>
          {error}
        </div>
      )}
    </div>
  );
}

export default Input;