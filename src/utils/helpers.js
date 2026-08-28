import { WORK_DAY_HOURS } from './constants';

/**
 * Генерация ID задачи по шаблону: XX-1234
 * @returns {string} Сгенерированный ID
 */
export const generateTaskId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const getRandomLetter = () => letters.charAt(Math.floor(Math.random() * letters.length));
  const getRandomDigit = () => Math.floor(Math.random() * 9) + 1; // 1-9
  
  return `${getRandomLetter()}${getRandomLetter()}-${getRandomDigit()}${getRandomDigit()}${getRandomDigit()}${getRandomDigit()}`;
};

/**
 * Форматирование времени (часы → дни.часы)
 * @param {number} hours - Количество часов
 * @returns {string} Отформатированное время
 */
export const formatTime = (hours) => {
  if (typeof hours !== 'number' || hours < 0) return '0ч';
  
  const days = Math.floor(hours / WORK_DAY_HOURS);
  const remainingHours = hours % WORK_DAY_HOURS;
  
  if (days > 0 && remainingHours > 0) return `${days}д.${remainingHours}ч`;
  if (days > 0) return `${days}д`;
  return `${remainingHours}ч`;
};

/**
 * Парсинг времени из строки (дни.часы → часы)
 * @param {string} formattedTime - Строка вида "1д.6ч" или "8ч"
 * @returns {number} Количество часов
 */
export const parseTime = (formattedTime) => {
  if (!formattedTime) return 0;
  
  const daysMatch = formattedTime.match(/(\d+)д/);
  const hoursMatch = formattedTime.match(/(\d+)ч/);
  
  const days = daysMatch ? parseInt(daysMatch[1], 10) : 0;
  const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
  
  return days * WORK_DAY_HOURS + hours;
};

/**
 * Генерация случайного ID пользователя
 * @returns {string} ID пользователя
 */
export const generateUserId = () => {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
};

/**
 * Форматирование даты в локальный формат
 * @param {string|Date} date - Дата
 * @param {string} locale - Локаль
 * @returns {string} Отформатированная дата
 */
export const formatDate = (date, locale = 'ru-RU') => {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Расчет количества рабочих дней между датами
 * @param {string|Date} startDate - Дата начала
 * @param {string|Date} endDate - Дата окончания
 * @returns {number} Количество рабочих дней
 */
export const getWorkingDays = (startDate, endDate) => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return 0;
  
  let count = 0;
  const current = new Date(start);
  
  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // 0 = Sunday, 6 = Saturday
      count++;
    }
    current.setDate(current.getDate() + 1);
  }
  
  return count;
};

/**
 * Проверка, является ли строка валидной датой
 * @param {string} dateString - Строка с датой
 * @returns {boolean}
 */
export const isValidDate = (dateString) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

/**
 * Получение текущей даты в формате YYYY-MM-DD
 * @returns {string}
 */
export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Сравнение дат (только дата, без времени)
 * @param {string|Date} date1 - Первая дата
 * @param {string|Date} date2 - Вторая дата
 * @returns {number} -1, 0, 1
 */
export const compareDates = (date1, date2) => {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
};

/**
 * Дебаунс для поиска
 * @param {Function} func - Функция для дебаунса
 * @param {number} delay - Задержка в мс
 * @returns {Function} Обернутая функция
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};