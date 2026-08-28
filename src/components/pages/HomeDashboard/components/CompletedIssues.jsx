import React, { useState } from 'react';
import { formatDate } from '../../../../utils/helpers';
import Button from '../../../shared/Button';
import styles from './CompletedIssues.module.css';

/**
 * @typedef {Object} CompletedIssuesProps
 * @property {Object[]} tasks - Список выполненных задач
 * @property {Object[]} teamMembers - Список участников команды
 */

/**
 * Компонент списка выполненных задач
 * @param {CompletedIssuesProps} props
 * @returns {JSX.Element}
 */
function CompletedIssues({ tasks = [], teamMembers = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  // Сортировка по дате закрытия (новые сверху)
  const sortedTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 10);

  /**
   * Получение имени исполнителя по ID
   * @param {string} assigneeId - ID исполнителя
   * @returns {string} Имя исполнителя
   */
  const getAssigneeName = (assigneeId) => {
    const member = teamMembers.find(m => m.id === assigneeId);
    return member ? member.fullName : 'Не назначен';
  };

  /**
   * Получение цвета для типа задачи
   * @param {string} type - Тип задачи
   * @returns {string} CSS класс цвета
   */
  const getTypeColor = (type) => {
    const typeMap = {
      'Story': 'story',
      'Task': 'task',
      'Bug': 'bug'
    };
    return typeMap[type] || 'default';
  };

  /**
   * Переключение раскрытия карточки
   * @param {string} id - ID задачи
   */
  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (sortedTasks.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Нет выполненных задач</p>
      </div>
    );
  }

  return (
    <div className={styles.completedIssues}>
      <h3 className={styles.title}>✅ Выполненные задачи</h3>
      <div className={styles.list}>
        {sortedTasks.map((task) => (
          <div 
            key={task.id}
            className={`${styles.card} ${expandedId === task.id ? styles.expanded : ''}`}
          >
            <div 
              className={styles.cardHeader}
              onClick={() => toggleExpand(task.id)}
              role="button"
              tabIndex={0}
              aria-expanded={expandedId === task.id}
            >
              <div className={styles.cardMain}>
                <span className={styles.taskId}>{task.id}</span>
                <span className={styles.taskTitle}>{task.title}</span>
                <span className={`${styles.typeBadge} ${styles[getTypeColor(task.type)]}`}>
                  {task.type || 'Task'}
                </span>
              </div>
              <div className={styles.cardMeta}>
                <span className={styles.assignee}>
                  {getAssigneeName(task.assignee)}
                </span>
                <span className={styles.date}>
                  {formatDate(task.updatedAt)}
                </span>
                <span className={styles.expandIcon}>
                  {expandedId === task.id ? '▼' : '▶'}
                </span>
              </div>
            </div>
            
            {expandedId === task.id && (
              <div className={styles.cardDetails}>
                {task.description && (
                  <div className={styles.detailSection}>
                    <strong>Описание:</strong>
                    <p>{task.description}</p>
                  </div>
                )}
                {task.comments && (
                  <div className={styles.detailSection}>
                    <strong>Комментарии:</strong>
                    <p>{task.comments}</p>
                  </div>
                )}
                {task.watchers && task.watchers.length > 0 && (
                  <div className={styles.detailSection}>
                    <strong>Наблюдатели:</strong>
                    <div className={styles.watchers}>
                      {task.watchers.map(id => {
                        const watcher = teamMembers.find(m => m.id === id);
                        return watcher ? (
                          <span key={id} className={styles.watcher}>
                            {watcher.fullName}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
                <div className={styles.detailMeta}>
                  <span>⏱ {task.formattedTime || `${task.estimatedHours}ч`}</span>
                  <span>📅 {formatDate(task.createdAt)}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CompletedIssues;