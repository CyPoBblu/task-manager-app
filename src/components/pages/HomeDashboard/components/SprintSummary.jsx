import React from 'react';
import { formatDate, getDaysRemaining } from '../../../../utils/helpers';
import styles from './SprintSummary.module.css';

/**
 * @typedef {Object} SprintSummaryProps
 * @property {Object} sprint - Данные спринта
 */

/**
 * Компонент сводки по спринту
 * @param {SprintSummaryProps} props
 * @returns {JSX.Element}
 */
function SprintSummary({ sprint }) {
  if (!sprint) {
    return (
      <div className={styles.empty}>
        <p>Нет активного спринта</p>
      </div>
    );
  }

  const daysRemaining = getDaysRemaining(sprint.endDate);
  const totalDays = getDaysRemaining(sprint.startDate, sprint.endDate);
  const daysPassed = totalDays - daysRemaining;

  const getStatusColor = (status) => {
    const statusMap = {
      'In Progress': 'inProgress',
      'Completed': 'completed',
      'Cancelled': 'cancelled'
    };
    return statusMap[status] || 'default';
  };

  return (
    <div className={styles.summary}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.sprintName}>{sprint.name}</h2>
          <p className={styles.sprintGoal}>🎯 {sprint.goal}</p>
        </div>
        <div className={`${styles.status} ${styles[getStatusColor(sprint.status)]}`}>
          {sprint.status === 'In Progress' ? 'В работе' :
           sprint.status === 'Completed' ? 'Завершён' :
           sprint.status === 'Cancelled' ? 'Отменён' : sprint.status}
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>Прогресс</div>
          <div className={styles.progressWrapper}>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill}
                style={{ width: `${sprint.progressPercent}%` }}
              />
            </div>
            <span className={styles.progressValue}>
              {sprint.progressPercent}%
            </span>
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={styles.statLabel}>Оставшиеся задачи</div>
          <div className={styles.statValue}>
            {sprint.remainingIssues}
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={styles.statLabel}>Длительность</div>
          <div className={styles.statValue}>
            {daysPassed} / {totalDays} дней
          </div>
          <div className={styles.statSub}>
            {daysRemaining > 0 ? `Осталось ${daysRemaining} дн.` : 'Спринт завершён'}
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={styles.statLabel}>Период</div>
          <div className={styles.statValue}>
            {formatDate(sprint.startDate)} — {formatDate(sprint.endDate)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SprintSummary;