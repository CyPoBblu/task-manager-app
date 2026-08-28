import React from 'react';
import styles from './Button.module.css';

/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} children - Содержимое кнопки
 * @property {string} variant - Вариант стиля (primary, secondary, outline, danger, success)
 * @property {string} size - Размер (sm, md, lg)
 * @property {string} type - Тип кнопки (button, submit, reset)
 * @property {function} onClick - Обработчик клика
 * @property {boolean} disabled - Отключена
 * @property {boolean} fullWidth - На всю ширину
 * @property {string} className - Дополнительные классы
 * @property {React.ReactNode} icon - Иконка
 * @property {Object} rest - Остальные пропсы
 */

/**
 * Переиспользуемый компонент кнопки
 * @param {ButtonProps} props
 * @returns {JSX.Element}
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  disabled = false,
  fullWidth = false,
  className = '',
  icon,
  ...rest
}) {
  const buttonClasses = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
}

export default Button;