import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

/**
 * Горизонтальная навигационная панель
 * @returns {JSX.Element}
 */
function Sidebar() {
  const menuItems = [
    { 
      path: '/dashboard', 
      label: 'Рабочий стол', 
      icon: '📊',
      description: 'Обзор проекта'
    },
    { 
      path: '/sprint', 
      label: 'Активный спринт', 
      icon: '🚀',
      description: 'Канбан-доска'
    },
    { 
      path: '/admin', 
      label: 'Администрирование', 
      icon: '⚙️',
      description: 'Управление'
    }
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.icon}>{item.icon}</span>
            <div className={styles.linkContent}>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.description}>{item.description}</span>
            </div>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Sidebar;