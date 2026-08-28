import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import styles from './MainLayout.module.css';

/**
 * Основной макет приложения
 * @returns {JSX.Element}
 */
function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <Sidebar />
      <div className={styles.contentWrapper}>
        <main className={styles.mainContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;