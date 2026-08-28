import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../shared/Button/Button';
import './NotFound.module.css';

/**
 * Страница 404 - Не найдено
 * @returns {JSX.Element}
 */
function NotFound() {
  return (
    <div className="notFound">
      <div className="notFoundContent">
        <div className="notFoundIcon">🔍</div>
        <h1 className="notFoundCode">404</h1>
        <h2 className="notFoundTitle">Страница не найдена</h2>
        <p className="notFoundText">
          Извините, запрошенная страница не существует или была перемещена.
        </p>
        <Link to="/dashboard">
          <Button variant="primary" size="lg">
            🏠 Вернуться на главную
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;