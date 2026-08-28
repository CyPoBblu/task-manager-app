import React from 'react';
import styles from './IssuesTabs.module.css';

/**
 * @typedef {Object} IssuesTabsProps
 * @property {string} activeTab - Активная вкладка
 * @property {function} onTabChange - Обработчик смены вкладки
 * @property {Object[]} productTasks - Задачи по продукту
 * @property {Object[]} backlogTasks - Задачи бэклога
 * @property {Object[]} teamMembers - Участники команды
 */

/**
 * Компонент вкладок с задачами
 * @param {IssuesTabsProps} props
 * @returns {JSX.Element}
 */
function IssuesTabs({
  activeTab,
  onTabChange,
  productTasks = [],
  backlogTasks = [],
  teamMembers = []
}) {
  /**
   * Получение имени исполнителя
   * @param {string} assigneeId - ID исполнителя
   * @returns {string} Имя
   */
  const getAssigneeName = (assigneeId) => {
    const member = teamMembers.find(m => m.id === assigneeId);
    return member ? member.fullName : 'Не назначен';
  };

  /**
   * Получение цвета приоритета
   * @param {string} priority - Приоритет
   * @returns {string} CSS класс
   */
  const getPriorityColor = (priority) => {
    const priorityMap = {
      'High': 'high',
      'Medium': 'medium',
      'Low': 'low'
    };
    return priorityMap[priority] || 'default';
  };

  /**
   * Рендер списка задач
   * @param {Object[]} tasks - Список задач
   * @param {string} type - Тип списка
   * @returns {JSX.Element} Компонент списка
   */
  const renderTaskList = (tasks, type) => {
    if (tasks.length === 0) {
      return (
        <div className={styles.empty}>
          <p>Нет задач в этом разделе</p>
        </div>
      );
    }

    return (
      <div className={styles.taskList}>
        {tasks.map((task) => (
          <div key={task.id} className={styles.taskCard}>
            <div className={styles.taskHeader}>
              <span className={styles.taskId}>{task.id}</span>
              <span className={styles.taskTitle}>{task.title}</span>
              <span className={`${styles.priority} ${styles[getPriorityColor(task.priority)]}`}>
                {task.priority || 'Medium'}
              </span>
            </div>
            <div className={styles.taskMeta}>
              <span className={styles.status}>{task.status}</span>
              <span className={styles.assignee}>
                👤 {getAssigneeName(task.assignee)}
              </span>
              {task.estimatedHours && (
                <span className={styles.time}>⏱ {task.formattedTime || `${task.estimatedHours}ч`}</span>
              )}
              <button className={styles.detailsButton}>
                Подробнее →
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.tabs}>
      <div className={styles.tabHeader}>
        <button
          className={`${styles.tabButton} ${activeTab === 'Product' ? styles.active : ''}`}
          onClick={() => onTabChange('Product')}
          role="tab"
          aria-selected={activeTab === 'Product'}
        >
          📦 Product
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === 'Backlog' ? styles.active : ''}`}
          onClick={() => onTabChange('Backlog')}
          role="tab"
          aria-selected={activeTab === 'Backlog'}
        >
          📋 Backlog
        </button>
      </div>
      
      <div className={styles.tabContent}>
        {activeTab === 'Product' && renderTaskList(productTasks, 'Product')}
        {activeTab === 'Backlog' && renderTaskList(backlogTasks, 'Backlog')}
      </div>
    </div>
  );
}

export default IssuesTabs;