/**
 * Константы приложения
 */

export const TASK_STATUSES = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  REVIEW: 'Review',
  DONE: 'Done'
};

export const TASK_TYPES = {
  TASK: 'Task',
  BUG: 'Bug',
  STORY: 'Story'
};

export const PRIORITIES = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low'
};

// Русские названия приоритетов
export const PRIORITY_LABELS_RU = {
  'High': 'Высокий',
  'Medium': 'Средний',
  'Low': 'Низкий'
};

// Русские названия статусов
export const STATUS_LABELS_RU = {
  [TASK_STATUSES.TODO]: 'К выполнению',
  [TASK_STATUSES.IN_PROGRESS]: 'В работе',
  [TASK_STATUSES.REVIEW]: 'На проверке',
  [TASK_STATUSES.DONE]: 'Выполнено'
};

export const SPRINT_STATUSES = {
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

export const DASHBOARD_TABS = {
  PRODUCT: 'Product',
  BACKLOG: 'Backlog'
};

export const FILTER_TYPES = {
  ALL: 'All Team Issues',
  ONLY_MY: 'Only My Issues'
};

export const CHART_VIEWS = {
  TASKS: 'По задачам',
  HOURS: 'По часам'
};

// Маппинг статусов на русский язык
export const STATUS_LABELS = {
  [TASK_STATUSES.TODO]: 'К выполнению',
  [TASK_STATUSES.IN_PROGRESS]: 'В работе',
  [TASK_STATUSES.REVIEW]: 'На проверке',
  [TASK_STATUSES.DONE]: 'Выполнено'
};

// Маппинг приоритетов на русский язык
export const PRIORITY_LABELS = {
  [PRIORITIES.HIGH]: 'Высокий',
  [PRIORITIES.MEDIUM]: 'Средний',
  [PRIORITIES.LOW]: 'Низкий'
};

// Константы для валидации
export const WORK_DAY_HOURS = 8;
export const MIN_TITLE_LENGTH = 5;
export const MIN_SUBTITLE_LENGTH = 10;
export const MIN_DESCRIPTION_LENGTH = 40;
export const MIN_COMMENT_LENGTH = 40;
export const MIN_SPRINT_NAME_LENGTH = 3;
export const MIN_SPRINT_GOAL_LENGTH = 5;
export const MIN_MEMBER_NAME_LENGTH = 3;