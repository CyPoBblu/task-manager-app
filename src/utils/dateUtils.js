import { getWorkingDays } from './helpers';

/**
 * Расчет длительности спринта в рабочих днях
 * @param {string} startDate - Дата начала (YYYY-MM-DD)
 * @param {string} endDate - Дата окончания (YYYY-MM-DD)
 * @returns {number} Количество рабочих дней
 */
export const calculateSprintDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  return getWorkingDays(startDate, endDate);
};

/**
 * Расчет оставшегося времени спринта в часах
 * @param {string} startDate - Дата начала спринта
 * @param {string} endDate - Дата окончания спринта
 * @param {string} currentDate - Текущая дата
 * @returns {number} Оставшиеся рабочие часы
 */
export const getRemainingSprintHours = (startDate, endDate, currentDate = null) => {
  const now = currentDate ? new Date(currentDate) : new Date();
  const end = new Date(endDate);
  
  if (now > end) return 0;
  
  const remainingDays = getWorkingDays(now, end);
  return remainingDays * 8; // 8 рабочих часов в день
};

/**
 * Расчет процента завершения спринта
 * @param {number} totalIssues - Всего задач
 * @param {number} closedIssues - Выполненных задач
 * @returns {number} Процент
 */
export const calculateSprintProgress = (totalIssues, closedIssues) => {
  if (totalIssues === 0) return 0;
  return Math.round((closedIssues / totalIssues) * 100);
};

/**
 * Получение оставшихся дней до окончания спринта
 * @param {string} endDate - Дата окончания
 * @param {string} currentDate - Текущая дата
 * @returns {number} Оставшиеся дни
 */
export const getDaysRemaining = (endDate, currentDate = null) => {
  const now = currentDate ? new Date(currentDate) : new Date();
  const end = new Date(endDate);
  
  now.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  
  const diffTime = end - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays > 0 ? diffDays : 0;
};

/**
 * Форматирование даты для отображения в графике
 * @param {string} dateString - Дата в формате YYYY-MM-DD
 * @returns {string} Отформатированная дата
 */
export const formatChartDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit'
  });
};