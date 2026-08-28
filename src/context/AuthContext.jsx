import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUsers } from '../api/client';

/**
 * @typedef {Object} User
 * @property {string} id - ID пользователя
 * @property {string} fullName - Полное имя
 * @property {string} email - Email
 * @property {string} password - Пароль (только для имитации)
 * @property {string} position - Должность
 * @property {string} department - Подразделение
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User|null} user - Текущий пользователь
 * @property {function(string, string): Promise<void>} login - Авторизация
 * @property {function(): void} logout - Выход
 * @property {boolean} loading - Состояние загрузки
 * @property {boolean} isAuthenticated - Авторизован ли пользователь
 * @property {string|null} error - Ошибка авторизации
 */

const AuthContext = createContext(null);

/**
 * Провайдер аутентификации
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Проверка сохраненной сессии
    const token = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('currentUser');
    
    if (token && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Проверка валидности токена (имитация)
        const tokenData = JSON.parse(atob(token));
        if (tokenData.expires && Date.now() < tokenData.expires) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem('authToken');
          localStorage.removeItem('currentUser');
        }
      } catch (error) {
        console.error('Ошибка восстановления сессии:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  /**
   * Авторизация пользователя
   * @param {string} email - Email
   * @param {string} password - Пароль
   * @returns {Promise<void>}
   */
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await getUsers();
      const users = response.users || [];
      const foundUser = users.find(u => u.email === email && u.password === password);
      
      if (!foundUser) {
        throw new Error('Неверный email или пароль');
      }

      // Создаем токен (имитация JWT с истечением через 24 часа)
      const tokenData = {
        userId: foundUser.id,
        expires: Date.now() + 24 * 60 * 60 * 1000 // 24 часа
      };
      const token = btoa(JSON.stringify(tokenData));
      
      // Сохраняем в localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      
      setUser(foundUser);
    } catch (error) {
      setError(error.message || 'Ошибка авторизации');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Выход из системы
   */
  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    setUser(null);
    setError(null);
  };

  /**
   * Обновление данных пользователя
   */
  const updateUser = (updates) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const value = {
    user,
    login,
    logout,
    updateUser,
    loading,
    error,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Хук для использования контекста аутентификации
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}