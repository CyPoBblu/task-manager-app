import React, { useState } from 'react';
import { useAppContext } from '../../../context/AppContext';
import { useAuth } from '../../../context/AuthContext';
import { TASK_STATUSES, PRIORITY_LABELS_RU } from '../../../utils/constants';
import { formatDate } from '../../../utils/helpers';
import Button from '../../shared/Button/Button';
import Input from '../../shared/Input/Input';
import Select from '../../shared/Select/Select';
import Loader from '../../shared/Loader/Loader';
import StatisticsChart from './components/StatisticsChart';
import styles from './HomeDashboard.module.css';

function HomeDashboard() {
  const {
    sprint,
    tasks,
    teamMembers,
    statistics,
    selectedAssignee,
    searchQuery,
    activeTab,
    loading,
    error,
    setAssignee,
    setSearch,
    setActiveTab,
    loadAllData,
    clearError
  } = useAppContext();
  
  const { user } = useAuth();
  const [filterType, setFilterType] = useState('ALL');
  const [chartView, setChartView] = useState('TASKS');

  const getStatusColor = (status) => {
    const colorMap = {
      [TASK_STATUSES.TODO]: '#6b778c',
      [TASK_STATUSES.IN_PROGRESS]: '#ffab00',
      [TASK_STATUSES.REVIEW]: '#0052cc',
      [TASK_STATUSES.DONE]: '#36b37e'
    };
    return colorMap[status] || '#6b778c';
  };

  const getStatusLabel = (status) => {
    const labelMap = {
      [TASK_STATUSES.TODO]: 'К выполнению',
      [TASK_STATUSES.IN_PROGRESS]: 'В работе',
      [TASK_STATUSES.REVIEW]: 'На проверке',
      [TASK_STATUSES.DONE]: 'Выполнено'
    };
    return labelMap[status] || status;
  };

  const getPriorityColor = (priority) => {
    const priorityMap = {
      'High': '#ff5630',
      'Medium': '#ffab00',
      'Low': '#36b37e'
    };
    return priorityMap[priority] || '#6b778c';
  };

  const getPriorityLabel = (priority) => {
    return PRIORITY_LABELS_RU[priority] || priority || 'Средний';
  };

  const getAssigneeName = (assigneeId) => {
    if (!assigneeId) return 'Не назначен';
    const member = teamMembers.find(m => m.id === assigneeId);
    return member ? member.fullName : 'Не назначен';
  };

  const getAuthorName = (authorId) => {
    if (!authorId) return 'Неизвестен';
    const member = teamMembers.find(m => m.id === authorId);
    return member ? member.fullName : 'Неизвестен';
  };

  const filterTasks = (taskList) => {
    if (!taskList || taskList.length === 0) return [];
    let filtered = [...taskList];
    if (selectedAssignee && selectedAssignee !== 'all') {
      filtered = filtered.filter(task => task.assignee === selectedAssignee);
    }
    if (filterType === 'ONLY_MY' && user) {
      filtered = filtered.filter(task => task.assignee === user.id);
    }
    if (searchQuery && searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(task =>
        task.id?.toLowerCase().includes(query) ||
        task.title?.toLowerCase().includes(query) ||
        (task.description && task.description.toLowerCase().includes(query))
      );
    }
    return filtered;
  };

  const filteredTasks = filterTasks(tasks || []);
  const completedTasks = filteredTasks
    .filter(task => task.status === TASK_STATUSES.DONE)
    .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
    .slice(0, 5);
  const productTasks = filteredTasks.filter(task => task.type !== 'Bug');
  const backlogTasks = filteredTasks.filter(task => task.status === TASK_STATUSES.TODO);

  const taskStats = {
    total: filteredTasks.length,
    todo: filteredTasks.filter(t => t.status === TASK_STATUSES.TODO).length,
    inProgress: filteredTasks.filter(t => t.status === TASK_STATUSES.IN_PROGRESS).length,
    review: filteredTasks.filter(t => t.status === TASK_STATUSES.REVIEW).length,
    done: filteredTasks.filter(t => t.status === TASK_STATUSES.DONE).length
  };

  const assigneeOptions = [
    { value: 'all', label: 'Вся команда' },
    ...(teamMembers || []).map(member => ({
      value: member.id,
      label: member.fullName
    }))
  ];

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Loader size="lg" />
        <p>Загрузка данных...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorIcon}>⚠</div>
        <h2>Ошибка загрузки</h2>
        <p>{error}</p>
        <div className={styles.errorActions}>
          <button onClick={clearError} className={styles.retryButton}>
            Очистить ошибку
          </button>
          <button onClick={loadAllData} className={`${styles.retryButton} ${styles.retryButtonPrimary}`}>
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.title}>📊 Рабочий стол</h1>
        <p className={styles.subtitle}>Обзор текущего состояния проекта</p>
      </div>

      {/* Блок userInfo УДАЛЁН — информация о пользователе уже есть в хедере */}

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <div className={styles.filterButtons}>
            <Button
              variant={filterType === 'ALL' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setFilterType('ALL')}
            >
              Все задачи команды
            </Button>
            <Button
              variant={filterType === 'ONLY_MY' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setFilterType('ONLY_MY')}
            >
              Только мои задачи
            </Button>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <Select
            label="Исполнитель"
            options={assigneeOptions}
            value={selectedAssignee || 'all'}
            onChange={(e) => setAssignee(e.target.value)}
            className={styles.assigneeSelect}
          />
        </div>

        <div className={styles.filterGroup}>
          <Input
            type="text"
            placeholder="🔍 Поиск по ID, названию..."
            value={searchQuery || ''}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {sprint && (
        <div className={styles.sprintSummary}>
          <div className={styles.sprintHeader}>
            <h2 className={styles.sprintName}>🚀 {sprint.name || 'Без названия'}</h2>
            <p className={styles.sprintGoal}>🎯 {sprint.goal || 'Цель не указана'}</p>
            <div className={styles.sprintMeta}>
              <span className={styles.sprintStatus}>
                {sprint.status === 'In Progress' ? '🟢 В работе' : 
                 sprint.status === 'Completed' ? '✅ Завершён' : 
                 sprint.status === 'Cancelled' ? '⛔ Отменён' : '📌 Неизвестно'}
              </span>
              <span className={styles.sprintDates}>
                📅 {formatDate(sprint.startDate)} — {formatDate(sprint.endDate)}
              </span>
            </div>
          </div>

          <div className={styles.sprintStats}>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>Прогресс</div>
              <div className={styles.progressWrapper}>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${sprint.progressPercent || 0}%` }} />
                </div>
                <span className={styles.progressValue}>{sprint.progressPercent || 0}%</span>
              </div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>Осталось задач</div>
              <div className={styles.statValue}>
                {taskStats.todo + taskStats.inProgress + taskStats.review}
              </div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>Всего задач</div>
              <div className={styles.statValue}>{taskStats.total}</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>Выполнено</div>
              <div className={styles.statValue} style={{ color: '#36b37e' }}>
                {taskStats.done}
              </div>
            </div>
          </div>

          <div className={styles.quickStats}>
            <div className={styles.quickStat}>
              <span className={styles.quickStatLabel}>📝 К выполнению</span>
              <span className={styles.quickStatValue}>{taskStats.todo}</span>
            </div>
            <div className={styles.quickStat}>
              <span className={styles.quickStatLabel}>⚡ В работе</span>
              <span className={styles.quickStatValue} style={{ color: '#ffab00' }}>
                {taskStats.inProgress}
              </span>
            </div>
            <div className={styles.quickStat}>
              <span className={styles.quickStatLabel}>👀 На проверке</span>
              <span className={styles.quickStatValue} style={{ color: '#0052cc' }}>
                {taskStats.review}
              </span>
            </div>
            <div className={styles.quickStat}>
              <span className={styles.quickStatLabel}>✅ Выполнено</span>
              <span className={styles.quickStatValue} style={{ color: '#36b37e' }}>
                {taskStats.done}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className={styles.tabsWrapper}>
        <div className={styles.tabsHeader}>
          <button
            className={`${styles.tabButton} ${activeTab === 'Product' ? styles.tabButtonActive : ''}`}
            onClick={() => setActiveTab('Product')}
          >
            📦 Product ({productTasks.length})
          </button>
          <button
            className={`${styles.tabButton} ${activeTab === 'Backlog' ? styles.tabButtonActive : ''}`}
            onClick={() => setActiveTab('Backlog')}
          >
            📋 Backlog ({backlogTasks.length})
          </button>
        </div>

        <div className={styles.tabsContent}>
          {activeTab === 'Product' && (
            <div className={styles.taskTable}>
              {productTasks.length === 0 ? (
                <div className={styles.emptyState}>Нет задач в Product</div>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th className={`${styles.tableHeader} ${styles.tableHeaderFirst}`}>ID</th>
                      <th className={styles.tableHeader}>Название</th>
                      <th className={styles.tableHeader}>Приоритет</th>
                      <th className={styles.tableHeader}>Статус</th>
                      <th className={styles.tableHeader}>Автор</th>
                      <th className={styles.tableHeader}>Исполнитель</th>
                      <th className={styles.tableHeader}>Время</th>
                      <th className={`${styles.tableHeader} ${styles.tableHeaderLast}`}>Дата</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productTasks.map((task, index) => (
                      <tr key={task.id || index} className={styles.tableRow}>
                        <td className={`${styles.tableCell} ${styles.tableCellFirst}`}>
                          <span className={styles.taskId}>{task.id || '—'}</span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.taskTitle}>{task.title || 'Без названия'}</span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.priorityBadge} style={{ backgroundColor: getPriorityColor(task.priority) }}>
                            {getPriorityLabel(task.priority)}
                          </span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.statusBadge} style={{ backgroundColor: getStatusColor(task.status) }}>
                            {getStatusLabel(task.status)}
                          </span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.authorName}>{getAuthorName(task.author)}</span>
                        </td>
                        <td className={styles.tableCell}>
                          <div className={styles.assigneeCell}>
                            <span className={styles.assigneeAvatar}>
                              {getAssigneeName(task.assignee).charAt(0).toUpperCase()}
                            </span>
                            {getAssigneeName(task.assignee)}
                          </div>
                        </td>
                        <td className={styles.tableCell}>
                          {task.formattedTime || `${task.estimatedHours || 0}ч`}
                        </td>
                        <td className={`${styles.tableCell} ${styles.tableCellLast}`}>
                          {formatDate(task.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'Backlog' && (
            <div className={styles.taskTable}>
              {backlogTasks.length === 0 ? (
                <div className={styles.emptyState}>Нет задач в Backlog</div>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th className={`${styles.tableHeader} ${styles.tableHeaderFirst}`}>ID</th>
                      <th className={styles.tableHeader}>Название</th>
                      <th className={styles.tableHeader}>Приоритет</th>
                      <th className={styles.tableHeader}>Статус</th>
                      <th className={styles.tableHeader}>Автор</th>
                      <th className={styles.tableHeader}>Исполнитель</th>
                      <th className={styles.tableHeader}>Время</th>
                      <th className={`${styles.tableHeader} ${styles.tableHeaderLast}`}>Дата</th>
                    </tr>
                  </thead>
                  <tbody>
                    {backlogTasks.map((task, index) => (
                      <tr key={task.id || index} className={styles.tableRow}>
                        <td className={`${styles.tableCell} ${styles.tableCellFirst}`}>
                          <span className={styles.taskId}>{task.id || '—'}</span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.taskTitle}>{task.title || 'Без названия'}</span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.priorityBadge} style={{ backgroundColor: getPriorityColor(task.priority) }}>
                            {getPriorityLabel(task.priority)}
                          </span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.statusBadge} style={{ backgroundColor: getStatusColor(task.status) }}>
                            {getStatusLabel(task.status)}
                          </span>
                        </td>
                        <td className={styles.tableCell}>
                          <span className={styles.authorName}>{getAuthorName(task.author)}</span>
                        </td>
                        <td className={styles.tableCell}>
                          <div className={styles.assigneeCell}>
                            <span className={styles.assigneeAvatar}>
                              {getAssigneeName(task.assignee).charAt(0).toUpperCase()}
                            </span>
                            {getAssigneeName(task.assignee)}
                          </div>
                        </td>
                        <td className={styles.tableCell}>
                          {task.formattedTime || `${task.estimatedHours || 0}ч`}
                        </td>
                        <td className={`${styles.tableCell} ${styles.tableCellLast}`}>
                          {formatDate(task.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={styles.completedSection}>
        <h3 className={styles.sectionTitle}>✅ Выполненные задачи</h3>
        {completedTasks.length === 0 ? (
          <div className={styles.emptyState}>Нет выполненных задач</div>
        ) : (
          <div className={styles.completedList}>
            {completedTasks.map(task => (
              <div key={task.id} className={styles.completedCard}>
                <span className={styles.completedTaskId}>{task.id || '—'}</span>
                <span className={styles.completedTaskTitle}>{task.title || 'Без названия'}</span>
                <span className={styles.completedAssignee}>👤 {getAssigneeName(task.assignee)}</span>
                <span className={styles.completedDate}>📅 {formatDate(task.updatedAt || task.createdAt)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.chartSection}>
        <StatisticsChart
          statistics={statistics}
          sprint={sprint}
          chartView={chartView}
          onChartViewChange={setChartView}
          onExport={() => {
            if (statistics?.burndownData) {
              const csv = ['Дата,Осталось,Выполнено,Идеальный тренд'];
              statistics.burndownData.forEach(item => {
                csv.push(`${item.date},${item.remaining},${item.completed},${item.ideal || item.remaining}`);
              });
              const blob = new Blob(['\uFEFF' + csv.join('\n')], { type: 'text/csv;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `burndown_${new Date().toISOString().split('T')[0]}.csv`;
              a.click();
              URL.revokeObjectURL(url);
            }
          }}
        />
      </div>
    </div>
  );
}

export default HomeDashboard;