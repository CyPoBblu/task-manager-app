import React from 'react';
import Button from '../shared/Button/Button';
import styles from './Login.test.module.css';

function TestUsersTable({ 
  users = [], 
  loading = false, 
  onQuickLogin, 
  onFillForm 
}) {
  // hoveredBtn удалён — не использовался

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>🧪 Для тестов</h3>
          <span className={styles.badge}>Загрузка...</span>
        </div>
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <p>Загрузка пользователей...</p>
        </div>
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>🧪 Для тестов</h3>
          <span className={styles.badge}>Нет данных</span>
        </div>
        <div className={styles.empty}>
          <p>Нет доступных пользователей</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>🧪 Для тестов</h3>
        <span className={styles.badge}>
          {users.length} пользователей
        </span>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Пользователь</th>
              <th className={styles.tableHeader}>Должность</th>
              <th className={styles.tableHeader}>Email</th>
              <th className={styles.tableHeader}>Пароль</th>
              <th className={styles.tableHeader} colSpan="2">Действия</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className={styles.userRow}>
                <td className={styles.tableCell}>
                  <div className={styles.userCell}>
                    <div className={styles.userAvatar}>
                      {user.fullName.charAt(0).toUpperCase()}
                    </div>
                    <span className={styles.userName}>{user.fullName}</span>
                  </div>
                </td>
                
                <td className={styles.tableCell}>
                  <span className={styles.userPosition}>{user.position || '—'}</span>
                </td>
                
                <td className={styles.tableCell}>
                  <span className={styles.userEmail}>{user.email}</span>
                </td>
                
                <td className={styles.tableCell}>
                  <code className={styles.userPassword}>
                    {user.password || 'password123'}
                  </code>
                </td>
                
                <td className={styles.tableCell}>
                  <Button
                    variant="success"
                    size="sm"
                    className={styles.btnLogin}
                    onClick={() => onQuickLogin(user)}
                    title="Войти под этим пользователем"
                  >
                    🔑 Войти
                  </Button>
                </td>
                
                <td className={styles.tableCell}>
                  <Button
                    variant="outline"
                    size="sm"
                    className={styles.btnFill}
                    onClick={() => onFillForm(user)}
                    title="Заполнить форму данными пользователя"
                  >
                    📝 Заполнить
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.footer}>
        <span className={styles.hint}>
          💡 <strong>«Войти»</strong> — вход без ввода пароля • 
          <strong> «Заполнить»</strong> — подстановка данных в форму
        </span>
      </div>
    </div>
  );
}

export default TestUsersTable;