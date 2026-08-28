import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getUsers } from '../../api/client';
import Button from '../shared/Button/Button';
import Input from '../shared/Input/Input';
import TestUsersTable from './Login.test';
import './Login.module.css';

/**
 * Страница авторизации
 * @returns {JSX.Element}
 */
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await getUsers();
        setUsers(response.users || []);
      } catch (err) {
        console.error('Ошибка загрузки пользователей:', err);
      } finally {
        setUsersLoading(false);
      }
    };
    loadUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Ошибка авторизации');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (user) => {
    setLoading(true);
    setError('');
    try {
      await login(user.email, user.password || 'password123');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Ошибка авторизации');
    } finally {
      setLoading(false);
    }
  };

  const handleFillForm = (user) => {
    setEmail(user.email);
    setPassword(user.password || 'password123');
  };

  return (
    <div className="loginPage">
      <div className="loginContainer">
        <div className="loginLeft">
          <div className="loginHeader">
            <h1>📋 Task Manager</h1>
            <p>Войдите в систему для управления задачами</p>
          </div>

          <form onSubmit={handleSubmit} className="loginForm">
            <div className="formGroup">
              <label htmlFor="email" className="label">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="Введите email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="formGroup">
              <label htmlFor="password" className="label">
                Пароль
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Введите пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="errorMessage">
                <span className="errorIcon">⚠</span>
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={loading}
              className="submitButton"
            >
              {loading ? 'Вход...' : 'Войти'}
            </Button>
          </form>
        </div>

        <div className="loginRight">
          <TestUsersTable 
            users={users}
            loading={usersLoading}
            onQuickLogin={handleQuickLogin}
            onFillForm={handleFillForm}
          />
        </div>
      </div>
    </div>
  );
}

export default Login;