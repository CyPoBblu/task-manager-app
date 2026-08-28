import React from 'react';
import './Loader.module.css';

/**
 * @typedef {Object} LoaderProps
 * @property {string} size - Размер (sm, md, lg)
 * @property {string} color - Цвет
 * @property {string} className - Дополнительные классы
 */

/**
 * Компонент индикатора загрузки
 * @param {LoaderProps} props
 * @returns {JSX.Element}
 */
function Loader({ size = 'md', color, className = '' }) {
  return (
    <div className={`loader ${size} ${className}`}>
      <div 
        className="spinner" 
        style={color ? { borderTopColor: color } : undefined}
      />
    </div>
  );
}

export default Loader;