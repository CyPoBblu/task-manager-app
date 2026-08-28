import { 
  CURRENT_SPRINT, 
  TEAM_MEMBERS, 
  TASKS, 
  COMPLETED_ISSUES, 
  STATISTICS, 
  PRODUCT_TASKS, 
  BACKLOG_TASKS,
  CURRENT_USER
} from './mockData';

/**
 * Имитация API клиента
 * С задержками для имитации реального API
 */

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Получение данных из localStorage или мок-данных
 * @param {string} key - Ключ в localStorage
 * @param {any} defaultData - Данные по умолчанию
 * @returns {any} Данные
 */
const getData = (key, defaultData) => {
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return defaultData;
    }
  }
  return defaultData;
};

/**
 * Сохранение данных в localStorage
 * @param {string} key - Ключ в localStorage
 * @param {any} data - Данные для сохранения
 */
const setData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const apiClient = {
  /**
   * GET запрос
   * @param {string} url - URL эндпоинта
   * @param {Object} params - Параметры запроса
   * @returns {Promise} Promise с данными
   */
  get: async (url, params = {}) => {
    await delay(400 + Math.random() * 300);
    
    // Имитация ошибки в 5% случаев
    if (Math.random() < 0.05) {
      throw new Error('Сервер временно недоступен');
    }
    
    const handlers = {
      '/api/sprint/current': () => getData('currentSprint', CURRENT_SPRINT),
      '/api/users': () => ({ users: getData('teamMembers', TEAM_MEMBERS) }),
      '/api/tasks': () => ({ tasks: getData('tasks', TASKS) }),
      '/api/tasks/completed': () => ({ tasks: getData('completedIssues', COMPLETED_ISSUES) }),
      '/api/statistics': () => getData('statistics', STATISTICS),
      '/api/tasks/product': () => ({ tasks: getData('productTasks', PRODUCT_TASKS) }),
      '/api/tasks/backlog': () => ({ tasks: getData('backlogTasks', BACKLOG_TASKS) }),
      '/api/auth/me': () => getData('currentUser', CURRENT_USER)
    };
    
    const handler = handlers[url];
    if (handler) {
      return handler();
    }
    
    throw new Error(`Неизвестный эндпоинт: ${url}`);
  },

  /**
   * POST запрос
   * @param {string} url - URL эндпоинта
   * @param {Object} data - Данные для отправки
   * @returns {Promise} Promise с ответом
   */
  post: async (url, data) => {
    await delay(500 + Math.random() * 400);
    
    if (url === '/api/tasks') {
      const tasks = getData('tasks', TASKS);
      const newTask = { ...data, id: data.id || `TASK-${Date.now()}` };
      tasks.push(newTask);
      setData('tasks', tasks);
      return { success: true, task: newTask };
    }
    
    if (url === '/api/users') {
      const members = getData('teamMembers', TEAM_MEMBERS);
      const newMember = { ...data, id: data.id || `user_${Date.now()}` };
      members.push(newMember);
      setData('teamMembers', members);
      return { success: true, user: newMember };
    }
    
    if (url === '/api/sprint') {
      const sprint = data;
      setData('currentSprint', sprint);
      return { success: true, sprint };
    }
    
    throw new Error(`Неизвестный эндпоинт: ${url}`);
  },

  /**
   * PUT запрос
   * @param {string} url - URL эндпоинта
   * @param {Object} data - Данные для обновления
   * @returns {Promise} Promise с ответом
   */
  put: async (url, data) => {
    await delay(400 + Math.random() * 300);
    
    if (url === '/api/tasks' && data.id) {
      const tasks = getData('tasks', TASKS);
      const index = tasks.findIndex(t => t.id === data.id);
      if (index !== -1) {
        tasks[index] = { ...tasks[index], ...data };
        setData('tasks', tasks);
        return { success: true, task: tasks[index] };
      }
      return { success: false, error: 'Задача не найдена' };
    }
    
    throw new Error(`Неизвестный эндпоинт: ${url}`);
  },

  /**
   * DELETE запрос
   * @param {string} url - URL эндпоинта
   * @returns {Promise} Promise с ответом
   */
  delete: async (url) => {
    await delay(300 + Math.random() * 200);
    
    if (url.startsWith('/api/tasks/')) {
      const id = url.split('/').pop();
      const tasks = getData('tasks', TASKS);
      const filtered = tasks.filter(t => t.id !== id);
      setData('tasks', filtered);
      return { success: true };
    }
    
    throw new Error(`Неизвестный эндпоинт: ${url}`);
  }
};

// Экспорт отдельных функций для удобства
export const getSprint = () => apiClient.get('/api/sprint/current');
export const getUsers = () => apiClient.get('/api/users');
export const getTasks = () => apiClient.get('/api/tasks');
export const getTeamMembers = () => apiClient.get('/api/users');
export const getStatistics = () => apiClient.get('/api/statistics');
export const getProductTasks = () => apiClient.get('/api/tasks/product');
export const getBacklogTasks = () => apiClient.get('/api/tasks/backlog');
export const createTask = (task) => apiClient.post('/api/tasks', task);
export const createMember = (member) => apiClient.post('/api/users', member);
export const createSprint = (sprint) => apiClient.post('/api/sprint', sprint);
export const updateTask = (task) => apiClient.put('/api/tasks', task);
export const deleteTask = (id) => apiClient.delete(`/api/tasks/${id}`);