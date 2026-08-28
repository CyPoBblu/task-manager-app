import React, { useState } from 'react';
import { useAppContext } from '../../../context/AppContext';
import { useAuth } from '../../../context/AuthContext';
import { formatDate } from '../../../utils/helpers';
import { PRIORITIES, TASK_TYPES, PRIORITY_LABELS, STATUS_LABELS } from '../../../utils/constants';
import Button from '../../shared/Button/Button';
import Loader from '../../shared/Loader/Loader';
import SprintCreationForm from './components/SprintCreationForm';
import styles from './AdminPanel.module.css';

function AdminPanel() {
  const { 
    sprint, 
    tasks, 
    teamMembers, 
    loading, 
    error, 
    loadAllData,
    clearError
  } = useAppContext();
  
  const { user } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const isAdmin = user?.email === 'admin@task.com' || user?.role === 'admin';
  
  const previousSprintData = localStorage.getItem('previousSprint');
  const previousSprint = previousSprintData ? JSON.parse(previousSprintData) : null;

  const getStats = () => {
    if (!tasks) return { 
      total: 0, todo: 0, inProgress: 0, review: 0, done: 0,
      high: 0, medium: 0, low: 0,
      story: 0, task: 0, bug: 0
    };
    
    return {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'To Do').length,
      inProgress: tasks.filter(t => t.status === 'In Progress').length,
      review: tasks.filter(t => t.status === 'Review').length,
      done: tasks.filter(t => t.status === 'Done').length,
      high: tasks.filter(t => t.priority === PRIORITIES.HIGH).length,
      medium: tasks.filter(t => t.priority === PRIORITIES.MEDIUM).length,
      low: tasks.filter(t => t.priority === PRIORITIES.LOW).length,
      story: tasks.filter(t => t.type === TASK_TYPES.STORY).length,
      task: tasks.filter(t => t.type === TASK_TYPES.TASK).length,
      bug: tasks.filter(t => t.type === TASK_TYPES.BUG).length
    };
  };

  const stats = getStats();

  const handleSprintCreate = (sprintData) => {
    const newSprint = {
      ...sprintData,
      id: `sprint_${Date.now()}`,
      status: 'In Progress',
      progressPercent: 0,
      remainingIssues: 0,
      totalHours: 0,
      completedHours: 0,
      createdAt: new Date().toISOString(),
      createdBy: user?.fullName || 'admin'
    };
    
    if (sprint && sprint.status === 'In Progress') {
      const oldSprint = { ...sprint, status: 'Completed', completedAt: new Date().toISOString() };
      localStorage.setItem('previousSprint', JSON.stringify(oldSprint));
    }
    
    localStorage.setItem('currentSprint', JSON.stringify(newSprint));
    
    setTimeout(() => {
      loadAllData();
    }, 50);
    
    setIsCreating(false);
    
    setSuccessMessage(`✅ Спринт "${sprintData.name}" успешно создан!`);
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  const handleArchiveSprint = () => {
    if (!sprint) {
      setSuccessMessage('⚠️ Нет активного спринта для архивирования');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }
    
    if (!window.confirm(`Вы уверены, что хотите архивировать спринт "${sprint.name}"?`)) {
      return;
    }
    
    const archivedSprint = { 
      ...sprint, 
      status: 'Completed', 
      completedAt: new Date().toISOString(),
      archivedBy: user?.fullName || 'admin'
    };
    
    const existingArchive = localStorage.getItem('previousSprint');
    if (existingArchive) {
      localStorage.setItem('olderSprint', existingArchive);
    }
    
    localStorage.setItem('previousSprint', JSON.stringify(archivedSprint));
    localStorage.removeItem('currentSprint');
    
    loadAllData();
    setTimeout(() => {
      loadAllData();
    }, 100);
    setTimeout(() => {
      loadAllData();
    }, 300);
    
    setSuccessMessage(`📦 Спринт "${sprint.name}" заархивирован`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleRestoreSprint = () => {
    if (!previousSprint) {
      setSuccessMessage('⚠️ Нет архивированных спринтов');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }

    if (sprint && sprint.status === 'In Progress') {
      if (!window.confirm(`⚠️ Уже есть активный спринт "${sprint.name}". Восстановление архивированного спринта закроет текущий. Продолжить?`)) {
        return;
      }
    }

    try {
      const restoredSprint = { ...previousSprint };
      restoredSprint.status = 'In Progress';
      delete restoredSprint.completedAt;
      delete restoredSprint.archivedBy;
      
      if (sprint && sprint.status === 'In Progress') {
        const oldSprint = { ...sprint, status: 'Completed', completedAt: new Date().toISOString() };
        localStorage.setItem('previousSprint', JSON.stringify(oldSprint));
      }
      
      localStorage.setItem('currentSprint', JSON.stringify(restoredSprint));
      localStorage.removeItem('previousSprint');
      
      loadAllData();
      setTimeout(() => {
        loadAllData();
      }, 100);
      
      setSuccessMessage(`✅ Спринт "${restoredSprint.name}" успешно восстановлен!`);
      setTimeout(() => setSuccessMessage(''), 5000);
      
    } catch (error) {
      setSuccessMessage(`❌ Ошибка восстановления: ${error.message}`);
      setTimeout(() => setSuccessMessage(''), 5000);
    }
  };

  /**
   * Удаление архивированного спринта (исправленная версия)
   */
  const handleDeleteArchivedSprint = () => {
    // Проверяем наличие архивированного спринта
    const previousSprintData = localStorage.getItem('previousSprint');
    if (!previousSprintData) {
      setSuccessMessage('⚠️ Нет архивированных спринтов для удаления');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }

    const sprintToDelete = JSON.parse(previousSprintData);
    
    // Двойное подтверждение
    if (!window.confirm(`⚠️ Вы уверены, что хотите удалить архивированный спринт "${sprintToDelete.name}"?`)) {
      return;
    }
    
    if (!window.confirm(`⛔ Последнее предупреждение! Спринт "${sprintToDelete.name}" будет удалён навсегда!`)) {
      return;
    }
    
    try {
      // Проверяем, есть ли более старый архив (olderSprint)
      const olderSprintData = localStorage.getItem('olderSprint');
      
      if (olderSprintData) {
        // Если есть более старый архив, перемещаем его на место текущего
        localStorage.setItem('previousSprint', olderSprintData);
        localStorage.removeItem('olderSprint');
      } else {
        // Если нет, просто удаляем текущий архив
        localStorage.removeItem('previousSprint');
      }
      
      // Принудительная перезагрузка данных с задержкой
      loadAllData();
      setTimeout(() => {
        loadAllData();
      }, 100);
      setTimeout(() => {
        loadAllData();
      }, 300);
      
      setSuccessMessage(`🗑️ Спринт "${sprintToDelete.name}" успешно удалён из архива!`);
      setTimeout(() => setSuccessMessage(''), 5000);
      
    } catch (error) {
      setSuccessMessage(`❌ Ошибка удаления: ${error.message}`);
      setTimeout(() => setSuccessMessage(''), 5000);
      console.error('Ошибка удаления архивированного спринта:', error);
    }
  };

  const handleClearAllData = () => {
    if (!window.confirm('⚠️ Вы уверены, что хотите удалить ВСЕ данные? Это действие необратимо!')) return;
    if (!window.confirm('⛔ Последнее предупреждение! Все данные будут удалены навсегда!')) return;
    
    const previousSprint = localStorage.getItem('previousSprint');
    const olderSprint = localStorage.getItem('olderSprint');
    
    localStorage.clear();
    
    if (previousSprint) {
      localStorage.setItem('previousSprint', previousSprint);
    }
    if (olderSprint) {
      localStorage.setItem('olderSprint', olderSprint);
    }
    
    loadAllData();
    setTimeout(() => {
      loadAllData();
    }, 100);
    
    setSuccessMessage('🗑️ Все данные (кроме архивных спринтов) успешно очищены!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const exportJSON = () => {
    if (!sprint) {
      setSuccessMessage('⚠️ Нет активного спринта для экспорта');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }
    
    const exportData = {
      sprint: {
        id: sprint.id,
        name: sprint.name,
        goal: sprint.goal,
        status: sprint.status,
        startDate: sprint.startDate,
        endDate: sprint.endDate,
        duration: sprint.duration,
        progressPercent: sprint.progressPercent,
        createdAt: sprint.createdAt,
        createdBy: sprint.createdBy || 'admin'
      },
      tasks: tasks.map(task => ({
        id: task.id,
        title: task.title,
        subtitle: task.subtitle,
        status: task.status,
        priority: task.priority,
        assignee: teamMembers.find(m => m.id === task.assignee)?.fullName || 'Не назначен',
        author: teamMembers.find(m => m.id === task.author)?.fullName || 'Неизвестен',
        estimatedHours: task.estimatedHours,
        formattedTime: task.formattedTime,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
        watchers: task.watchers ? task.watchers.map(id => 
          teamMembers.find(m => m.id === id)?.fullName || 'Неизвестен'
        ) : []
      })),
      team: teamMembers.map(member => ({
        id: member.id,
        fullName: member.fullName,
        position: member.position,
        department: member.department,
        email: member.email
      })),
      statistics: {
        total: stats.total,
        byStatus: {
          todo: stats.todo,
          inProgress: stats.inProgress,
          review: stats.review,
          done: stats.done
        },
        byPriority: {
          high: stats.high,
          medium: stats.medium,
          low: stats.low
        },
        byType: {
          story: stats.story,
          task: stats.task,
          bug: stats.bug
        }
      },
      exportedAt: new Date().toISOString()
    };
    
    const json = JSON.stringify(exportData, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sprint_export_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setSuccessMessage('📊 Данные экспортированы в JSON!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const exportCSV = () => {
    if (!tasks || tasks.length === 0) {
      setSuccessMessage('⚠️ Нет задач для экспорта');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }
    
    const headers = ['ID', 'Название', 'Статус', 'Приоритет', 'Исполнитель', 'Автор', 'Время', 'Создано'];
    const rows = tasks.map(task => [
      task.id,
      `"${task.title}"`,
      STATUS_LABELS[task.status] || task.status,
      PRIORITY_LABELS[task.priority] || task.priority || 'Средний',
      `"${teamMembers.find(m => m.id === task.assignee)?.fullName || 'Не назначен'}"`,
      `"${teamMembers.find(m => m.id === task.author)?.fullName || 'Неизвестен'}"`,
      task.formattedTime || `${task.estimatedHours}ч`,
      formatDate(task.createdAt)
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tasks_export_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setSuccessMessage('✅ CSV экспортирован!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const renderPriorityStats = () => {
    const total = stats.high + stats.medium + stats.low;
    if (total === 0) return null;
    
    return (
      <div className={styles.priorityStats}>
        <span className={styles.priorityLabel}>📊 Приоритеты:</span>
        <span className={styles.priorityHigh}>🔴 Высокий: {stats.high}</span>
        <span className={styles.priorityMedium}>🟡 Средний: {stats.medium}</span>
        <span className={styles.priorityLow}>🟢 Низкий: {stats.low}</span>
      </div>
    );
  };

  const renderTypeStats = () => {
    const total = stats.story + stats.task + stats.bug;
    if (total === 0) return null;
    
    return (
      <div className={styles.typeStats}>
        <span className={styles.typeLabel}>📋 Типы задач:</span>
        <span className={styles.typeStory}>📖 История: {stats.story}</span>
        <span className={styles.typeTask}>📌 Задача: {stats.task}</span>
        <span className={styles.typeBug}>🐛 Ошибка: {stats.bug}</span>
      </div>
    );
  };

  if (!isAdmin) {
    return (
      <div className={styles.accessDenied}>
        <div className={styles.accessDeniedIcon}>🔒</div>
        <h2 className={styles.accessDeniedTitle}>Доступ запрещён</h2>
        <p className={styles.accessDeniedText}>
          У вас недостаточно прав для доступа к панели администратора.
          Обратитесь к администратору для получения доступа.
        </p>
        <Button 
          variant="primary" 
          onClick={() => window.location.href = '/dashboard'}
        >
          Вернуться на главную
        </Button>
      </div>
    );
  }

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
    <div className={styles.adminPanel}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>⚙️ Панель администратора</h1>
          <p className={styles.subtitle}>Управление спринтами и настройками проекта</p>
        </div>
        <div className={styles.headerActions}>
          {sprint && sprint.status === 'In Progress' && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleArchiveSprint}
            >
              📦 Архивировать спринт
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={exportCSV}
            disabled={!tasks || tasks.length === 0}
          >
            📥 Экспорт CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportJSON}
            disabled={!sprint}
          >
            📊 Экспорт JSON
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleClearAllData}
            className={styles.clearButton}
          >
            🗑️ Очистить данные
          </Button>
        </div>
      </div>

      {successMessage && (
        <div className={styles.successMessage}>
          {successMessage}
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>📋 Создание нового спринта</h2>
            {!isCreating ? (
              <Button variant="primary" onClick={() => setIsCreating(true)}>
                ➕ Создать спринт
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setIsCreating(false)}>
                ✖ Отмена
              </Button>
            )}
          </div>

          {isCreating && (
            <>
              {sprint && sprint.status === 'In Progress' && (
                <div className={styles.warning}>
                  <span className={styles.warningIcon}>⚠️</span>
                  <div>
                    <strong>Внимание!</strong>
                    <p>Уже есть активный спринт "{sprint.name}". Создание нового спринта закроет текущий.</p>
                  </div>
                </div>
              )}
              <SprintCreationForm 
                onSubmit={handleSprintCreate}
                isLoading={loading}
              />
            </>
          )}

          {!isCreating && (
            <div className={styles.infoBox}>
              <span className={styles.infoIcon}>💡</span>
              <span className={styles.infoText}>
                Нажмите «Создать спринт» для начала нового спринта
              </span>
            </div>
          )}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>📊 Текущий спринт</h2>
          
          {sprint ? (
            <div className={styles.currentSprint}>
              <div className={styles.sprintInfo}>
                <div className={styles.sprintField}>
                  <span className={styles.fieldLabel}>Название:</span>
                  <span className={styles.fieldValue}>{sprint.name}</span>
                </div>
                <div className={styles.sprintField}>
                  <span className={styles.fieldLabel}>Цель:</span>
                  <span className={styles.fieldValue}>{sprint.goal}</span>
                </div>
                <div className={styles.sprintField}>
                  <span className={styles.fieldLabel}>Длительность:</span>
                  <span className={styles.fieldValue}>{sprint.duration || '—'} рабочих дней</span>
                </div>
                <div className={styles.sprintField}>
                  <span className={styles.fieldLabel}>Период:</span>
                  <span className={styles.fieldValue}>
                    {formatDate(sprint.startDate)} — {formatDate(sprint.endDate)}
                  </span>
                </div>
                <div className={styles.sprintField}>
                  <span className={styles.fieldLabel}>Статус:</span>
                  <span className={`${styles.statusBadge} ${sprint.status === 'In Progress' ? styles.statusActive : styles.statusCompleted}`}>
                    {sprint.status === 'In Progress' ? '🟢 В работе' :
                     sprint.status === 'Completed' ? '✅ Завершён' :
                     sprint.status === 'Cancelled' ? '⛔ Отменён' : '—'}
                  </span>
                </div>
                <div className={styles.sprintField}>
                  <span className={styles.fieldLabel}>Прогресс:</span>
                  <div className={styles.progressWrapper}>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill}
                        style={{ width: `${sprint.progressPercent || 0}%` }}
                      />
                    </div>
                    <span className={styles.progressValue}>
                      {sprint.progressPercent || 0}%
                    </span>
                  </div>
                </div>
                {sprint.createdAt && (
                  <div className={styles.sprintField}>
                    <span className={styles.fieldLabel}>Создан:</span>
                    <span className={styles.fieldValue}>{formatDate(sprint.createdAt)}</span>
                  </div>
                )}
                {sprint.createdBy && (
                  <div className={styles.sprintField}>
                    <span className={styles.fieldLabel}>Создал:</span>
                    <span className={styles.fieldValue}>{sprint.createdBy}</span>
                  </div>
                )}
              </div>

              <div className={styles.sprintStats}>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>📊 Всего</span>
                  <span className={styles.statNumber}>{stats.total}</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>📝 К выполнению</span>
                  <span className={styles.statNumber} style={{ color: '#6b778c' }}>
                    {stats.todo}
                  </span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>⚡ В работе</span>
                  <span className={styles.statNumber} style={{ color: '#ffab00' }}>
                    {stats.inProgress}
                  </span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>👀 На проверке</span>
                  <span className={styles.statNumber} style={{ color: '#0052cc' }}>
                    {stats.review}
                  </span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>✅ Готово</span>
                  <span className={styles.statNumber} style={{ color: '#36b37e' }}>
                    {stats.done}
                  </span>
                </div>
              </div>

              {renderPriorityStats()}
              {renderTypeStats()}
            </div>
          ) : (
            <div className={styles.emptySprint}>
              <div className={styles.emptyIcon}>📭</div>
              <p className={styles.emptyTitle}>Нет активного спринта</p>
              <p className={styles.emptyHint}>Создайте новый спринт с помощью формы выше</p>
            </div>
          )}
        </div>
      </div>

      {previousSprint && (
        <div className={styles.archivedSection}>
          <div className={styles.archivedHeader}>
            <h2 className={styles.sectionTitle}>📦 Архивные спринты</h2>
            <span className={styles.archivedBadge}>1 спринт</span>
          </div>
          <div className={styles.archivedSprint}>
            <div className={styles.archivedInfo}>
              <div className={styles.archivedField}>
                <span className={styles.fieldLabel}>Название:</span>
                <span className={styles.fieldValue}>{previousSprint.name}</span>
              </div>
              <div className={styles.archivedField}>
                <span className={styles.fieldLabel}>Цель:</span>
                <span className={styles.fieldValue}>{previousSprint.goal}</span>
              </div>
              <div className={styles.archivedField}>
                <span className={styles.fieldLabel}>Статус:</span>
                <span className={`${styles.statusBadge} ${styles.statusCompleted}`}>
                  ✅ Завершён
                </span>
              </div>
              <div className={styles.archivedField}>
                <span className={styles.fieldLabel}>Завершён:</span>
                <span className={styles.fieldValue}>
                  {formatDate(previousSprint.completedAt || previousSprint.endDate)}
                </span>
              </div>
              <div className={styles.archivedField}>
                <span className={styles.fieldLabel}>Прогресс:</span>
                <span className={styles.fieldValue}>{previousSprint.progressPercent || 0}%</span>
              </div>
              {previousSprint.archivedBy && (
                <div className={styles.archivedField}>
                  <span className={styles.fieldLabel}>Архивировал:</span>
                  <span className={styles.fieldValue}>{previousSprint.archivedBy}</span>
                </div>
              )}
            </div>
            <div className={styles.archivedActions}>
              <Button 
                variant="primary" 
                size="sm" 
                onClick={handleRestoreSprint}
                className={styles.restoreButton}
              >
                🔄 Восстановить
              </Button>
              <Button 
                variant="danger" 
                size="sm" 
                onClick={handleDeleteArchivedSprint}
                className={styles.deleteArchivedButton}
              >
                🗑️ Удалить
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className={styles.teamSection}>
        <div className={styles.teamHeader}>
          <h2 className={styles.sectionTitle}>👥 Команда проекта</h2>
          <span className={styles.teamCount}>{teamMembers.length} участников</span>
        </div>
        
        {teamMembers.length === 0 ? (
          <div className={styles.emptyTeam}>
            <p>Нет участников в команде</p>
            <p className={styles.hint}>Добавьте участников на странице "Активный спринт"</p>
          </div>
        ) : (
          <div className={styles.teamList}>
            {teamMembers.map(member => {
              const taskCount = tasks?.filter(t => t.assignee === member.id).length || 0;
              const completedCount = tasks?.filter(t => t.assignee === member.id && t.status === 'Done').length || 0;
              
              return (
                <div key={member.id} className={styles.teamCard}>
                  <div className={styles.teamAvatar}>
                    {member.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.teamInfo}>
                    <div className={styles.teamName}>{member.fullName}</div>
                    <div className={styles.teamPosition}>{member.position}</div>
                    <div className={styles.teamDepartment}>{member.department}</div>
                    <div className={styles.teamStats}>
                      <span>📋 {taskCount} задач</span>
                      <span>✅ {completedCount} выполнено</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;