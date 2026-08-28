import {
  MIN_TITLE_LENGTH,
  MIN_SUBTITLE_LENGTH,
  MIN_DESCRIPTION_LENGTH,
  MIN_COMMENT_LENGTH,
  MIN_SPRINT_NAME_LENGTH,
  MIN_SPRINT_GOAL_LENGTH,
  MIN_MEMBER_NAME_LENGTH
} from './constants';

/**
 * Валидация полей задачи
 */
export const taskValidators = {
  title: (value) => {
    if (!value || value.trim().length < MIN_TITLE_LENGTH) {
      return `Заголовок должен содержать минимум ${MIN_TITLE_LENGTH} символов`;
    }
    return null;
  },
  
  subtitle: (value) => {
    if (!value || value.trim().length < MIN_SUBTITLE_LENGTH) {
      return `Подзаголовок должен содержать минимум ${MIN_SUBTITLE_LENGTH} символов`;
    }
    return null;
  },
  
  author: (value) => {
    if (!value) return 'Автор обязателен';
    return null;
  },
  
  assignee: (value) => {
    if (!value) return 'Исполнитель обязателен';
    return null;
  },
  
  estimatedHours: (value) => {
    const hours = Number(value);
    if (isNaN(hours) || hours <= 0) {
      return 'Время выполнения должно быть положительным числом';
    }
    if (hours > 1000) {
      return 'Время выполнения не может превышать 1000 часов';
    }
    return null;
  },
  
  description: (value) => {
    if (!value || value.trim().length < MIN_DESCRIPTION_LENGTH) {
      return `Описание должно содержать минимум ${MIN_DESCRIPTION_LENGTH} символов`;
    }
    return null;
  },
  
  comments: (value) => {
    if (value && value.trim().length > 0 && value.trim().length < MIN_COMMENT_LENGTH) {
      return `Комментарии должны содержать минимум ${MIN_COMMENT_LENGTH} символов`;
    }
    return null;
  }
};

/**
 * Валидация полей спринта
 */
export const sprintValidators = {
  name: (value) => {
    if (!value || value.trim().length < MIN_SPRINT_NAME_LENGTH) {
      return `Имя спринта должно содержать минимум ${MIN_SPRINT_NAME_LENGTH} символа`;
    }
    if (value.trim().length > 100) {
      return 'Имя спринта не должно превышать 100 символов';
    }
    return null;
  },
  
  goal: (value) => {
    if (!value || value.trim().length < MIN_SPRINT_GOAL_LENGTH) {
      return `Цель спринта должна содержать минимум ${MIN_SPRINT_GOAL_LENGTH} символов`;
    }
    return null;
  },
  
  startDate: (value, today) => {
    if (!value) return 'Дата начала обязательна';
    const start = new Date(value);
    const now = new Date(today || new Date());
    now.setHours(0, 0, 0, 0);
    if (start < now) {
      return 'Дата начала не может быть в прошлом';
    }
    return null;
  },
  
  endDate: (value, startDate) => {
    if (!value) return 'Дата окончания обязательна';
    const end = new Date(value);
    const start = startDate ? new Date(startDate) : null;
    if (start && end < start) {
      return 'Дата окончания не может быть раньше даты начала';
    }
    return null;
  }
};

/**
 * Валидация полей участника
 */
export const memberValidators = {
  fullName: (value) => {
    if (!value || value.trim().length < MIN_MEMBER_NAME_LENGTH) {
      return `ФИО должно содержать минимум ${MIN_MEMBER_NAME_LENGTH} символа`;
    }
    return null;
  },
  
  position: (value) => {
    if (!value || value.trim().length === 0) {
      return 'Должность обязательна';
    }
    return null;
  },
  
  department: (value) => {
    if (!value || value.trim().length === 0) {
      return 'Подразделение обязательно';
    }
    return null;
  }
};

/**
 * Проверка наличия ошибок в объекте
 * @param {Object} errors - Объект с ошибками
 * @returns {boolean} Есть ли ошибки
 */
export const hasErrors = (errors) => {
  return Object.values(errors).some(error => error !== null && error !== undefined);
};

/**
 * Получение активных ошибок (не null)
 * @param {Object} errors - Объект с ошибками
 * @returns {Object} Только ошибки
 */
export const getActiveErrors = (errors) => {
  const active = {};
  Object.entries(errors).forEach(([key, value]) => {
    if (value) active[key] = value;
  });
  return active;
};