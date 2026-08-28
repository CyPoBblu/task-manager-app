import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../shared/Button/Button';
import styles from './Header.module.css';

/**
 * Хедер приложения
 * @returns {JSX.Element}
 */
function Header() {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* ===== ЛЕВАЯ ЧАСТЬ - ЛОГОТИП ===== */}
        <div className={styles.leftSection}>
          <div className={styles.logo}>
            <span className={styles.logoIcon} aria-hidden="true">📋</span>
            <span className={styles.logoText}>
              Task <span>Manager</span>
            </span>
          </div>
        </div>

        {/* ===== ЦЕНТРАЛЬНАЯ ЧАСТЬ - НАВИГАЦИЯ ===== */}
        <div className={styles.centerSection} />

        {/* ===== ПРАВАЯ ЧАСТЬ - ПОЛЬЗОВАТЕЛЬ И ВЫХОД ===== */}
        <div className={styles.rightSection}>
          {user && (
            <div className={styles.userInfo}>
              <div className={styles.userAvatar}>
                {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className={styles.userDetails}>
                <span className={styles.userName}>{user.fullName || 'Пользователь'}</span>
                <span className={styles.userRole}>{user.position || ''}</span>
              </div>
            </div>
          )}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={logout}
            className={styles.logoutButton}
          >
            <span className={styles.logoutIcon} aria-hidden="true">🚪</span>
            <span className={styles.logoutText}>Выйти</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;