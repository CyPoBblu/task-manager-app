import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useAppContext } from '../../../context/AppContext';
import { useAuth } from '../../../context/AuthContext';
import { TASK_STATUSES } from '../../../utils/constants';
import { formatDate } from '../../../utils/helpers';
import Button from '../../shared/Button/Button';
import Select from '../../shared/Select/Select';
import Loader from '../../shared/Loader/Loader';
import TaskCreationModal from './components/TaskCreationModal';
import MemberCreationModal from './components/MemberCreationModal';
import styles from './ActiveSprint.module.css';

function ActiveSprint() {
  const {
    sprint,
    tasks,
    teamMembers,
    loading,
    error,
    updateTaskStatus,
    selectedAssignee,
    setAssignee,
    addTask,
    loadAllData,
    clearError
  } = useAppContext();
  
  const { user } = useAuth();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  const filteredTasks = selectedAssignee === 'all'
    ? tasks
    : tasks.filter(task => task.assignee === selectedAssignee);

  const getTasksByStatus = (status) => {
    return filteredTasks.filter(task => task.status === status);
  };

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;
    updateTaskStatus(draggableId, destination.droppableId);
  };

  // getStatusColor удалена — не используется

  const getStatusLabel = (status) => {
    const labelMap = {
      [TASK_STATUSES.TODO]: 'К выполнению',
      [TASK_STATUSES.IN_PROGRESS]: 'В работе',
      [TASK_STATUSES.REVIEW]: 'На проверке',
      [TASK_STATUSES.DONE]: 'Готово'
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
    const labelMap = {
      'High': 'Высокий',
      'Medium': 'Средний',
      'Low': 'Низкий'
    };
    return labelMap[priority] || priority || 'Средний';
  };

  const getAssigneeName = (assigneeId) => {
    if (!assigneeId) return 'Не назначен';
    const member = teamMembers.find(m => m.id === assigneeId);
    return member ? member.fullName : 'Не назначен';
  };

  const getSprintTimeRemaining = () => {
    if (!sprint) return null;
    const now = new Date();
    const end = new Date(sprint.endDate);
    const diff = end - now;
    if (diff <= 0) return 'Спринт завершён';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return `${days}д ${hours}ч`;
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      [TASK_STATUSES.TODO]: '📝',
      [TASK_STATUSES.IN_PROGRESS]: '⚡',
      [TASK_STATUSES.REVIEW]: '👀',
      [TASK_STATUSES.DONE]: '✅'
    };
    return iconMap[status] || '📌';
  };

  const assigneeOptions = [
    { value: 'all', label: 'Все участники' },
    ...teamMembers.map(member => ({
      value: member.id,
      label: member.fullName
    }))
  ];

  const taskStats = {
    total: filteredTasks.length,
    todo: filteredTasks.filter(t => t.status === TASK_STATUSES.TODO).length,
    inProgress: filteredTasks.filter(t => t.status === TASK_STATUSES.IN_PROGRESS).length,
    review: filteredTasks.filter(t => t.status === TASK_STATUSES.REVIEW).length,
    done: filteredTasks.filter(t => t.status === TASK_STATUSES.DONE).length
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Loader size="lg" />
        <p>Загрузка доски...</p>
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
    <div className={styles.sprintPage}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>🚀 Активный спринт</h1>
          {sprint && (
            <div className={styles.sprintInfo}>
              <span className={styles.sprintName}>{sprint.name}</span>
              <span className={`${styles.sprintStatus} ${styles.sprintStatusActive}`}>
                🟢 В работе
              </span>
              <span className={styles.sprintDates}>
                📅 {formatDate(sprint.startDate)} — {formatDate(sprint.endDate)}
              </span>
              <span className={styles.sprintProgress}>
                📊 Прогресс: {sprint.progressPercent || 0}%
              </span>
              <span className={styles.sprintTimeRemaining}>
                ⏱ {getSprintTimeRemaining() || 'Ожидание'}
              </span>
            </div>
          )}
        </div>

        <div className={styles.headerRight}>
          <div className={styles.filters}>
            <Select
              label="Фильтр по участнику"
              options={assigneeOptions}
              value={selectedAssignee}
              onChange={(e) => setAssignee(e.target.value)}
              className={styles.filterSelect}
            />
          </div>

          <div className={styles.actions}>
            <Button
              variant="primary"
              onClick={() => setIsTaskModalOpen(true)}
            >
              ➕ Добавить задачу
            </Button>
            <Button
              variant="secondary"
              onClick={() => setIsMemberModalOpen(true)}
            >
              👤 Добавить участника
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.statsBar}>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>📊 Всего задач</span>
          <span className={styles.statNumber}>{taskStats.total}</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>📝 К выполнению</span>
          <span className={styles.statNumber}>{taskStats.todo}</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>⚡ В работе</span>
          <span className={styles.statNumber} style={{ color: '#ffab00' }}>
            {taskStats.inProgress}
          </span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>👀 На проверке</span>
          <span className={styles.statNumber} style={{ color: '#0052cc' }}>
            {taskStats.review}
          </span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>✅ Готово</span>
          <span className={styles.statNumber} style={{ color: '#36b37e' }}>
            {taskStats.done}
          </span>
        </div>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className={styles.board}>
          {Object.values(TASK_STATUSES).map((status) => {
            const tasksInColumn = getTasksByStatus(status);
            return (
              <Droppable key={status} droppableId={status}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`${styles.column} ${snapshot.isDraggingOver ? styles.draggingOver : ''}`}
                  >
                    <div className={styles.columnHeader}>
                      <span className={styles.columnTitle}>
                        {getStatusIcon(status)} {getStatusLabel(status)}
                      </span>
                      <span className={styles.columnCount}>{tasksInColumn.length}</span>
                    </div>

                    <div className={styles.columnContent}>
                      {tasksInColumn.map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`${styles.card} ${snapshot.isDragging ? styles.dragging : ''}`}
                              style={provided.draggableProps.style}
                            >
                              <div className={styles.cardHeader}>
                                <span className={styles.cardId}>{task.id}</span>
                                <span 
                                  className={styles.cardPriority}
                                  style={{ backgroundColor: getPriorityColor(task.priority) }}
                                >
                                  {getPriorityLabel(task.priority)}
                                </span>
                              </div>
                              
                              <div className={styles.cardTitle}>{task.title}</div>
                              
                              {task.subtitle && (
                                <div className={styles.cardSubtitle}>{task.subtitle}</div>
                              )}
                              
                              <div className={styles.cardMeta}>
                                <span className={styles.cardAssignee}>
                                  👤 {getAssigneeName(task.assignee)}
                                </span>
                                <span className={styles.cardTime}>
                                  ⏱ {task.formattedTime || `${task.estimatedHours}ч`}
                                </span>
                              </div>
                              
                              {task.watchers && task.watchers.length > 0 && (
                                <div className={styles.cardWatchers}>
                                  👁 {task.watchers.length} наблюдателей
                                </div>
                              )}
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      
                      {tasksInColumn.length === 0 && (
                        <div className={styles.emptyColumn}>
                          <span className={styles.emptyIcon}>📭</span>
                          <span className={styles.emptyText}>Нет задач</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </DragDropContext>

      <TaskCreationModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSubmit={addTask}
        teamMembers={teamMembers}
        currentUser={user}
        sprint={sprint}
      />

      <MemberCreationModal
        isOpen={isMemberModalOpen}
        onClose={() => setIsMemberModalOpen(false)}
        teamMembers={teamMembers}
        onMemberAdded={loadAllData}
      />
    </div>
  );
}

export default ActiveSprint;