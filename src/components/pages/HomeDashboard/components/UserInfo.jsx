import React from 'react';
import './UserInfo.module.css';

/**
 * @typedef {Object} UserInfoProps
 * @property {Object[]} users - Список всех пользователей
 * @property {Object} currentUser - Текущий авторизованный пользователь
 * @property {string} variant - Вариант отображения ('compact' | 'full')
 */

/**
 * Компонент отображения информации о пользователях
 * @param {UserInfoProps} props
 * @returns {JSX.Element}
 */
function UserInfo({ users, currentUser, variant = 'full' }) {
  if (!users || users.length === 0) {
    return null;
  }

  return (
    <div className={`usersInfo ${variant}`}>
      <div className="usersHeader">
        <h4 className="usersTitle">👥 Пользователи системы</h4>
        <span className="usersCount">{users.length} пользователей</span>
      </div>
      <div className="usersGrid">
        {users.map(user => {
          const isCurrentUser = user.id === currentUser?.id;
          return (
            <div 
              key={user.id} 
              className={`userCard ${isCurrentUser ? 'current' : ''}`}
            >
              <div className="userAvatarSmall">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="userData">
                <div className="userNameSmall">
                  {user.fullName}
                  {isCurrentUser && <span className="youBadge"> (Вы)</span>}
                </div>
                <div className="userEmail">📧 {user.email}</div>
                <div className="userPassword">🔑 Пароль: {user.password || 'password123'}</div>
                <div className="userPosition">💼 {user.position}</div>
                <div className="userDepartment">🏢 {user.department}</div>
              </div>
              {isCurrentUser && (
                <span className="currentBadge">👤 Текущий</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UserInfo;