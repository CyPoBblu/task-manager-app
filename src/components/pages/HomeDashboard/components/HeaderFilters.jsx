import React from 'react';
import Input from '../../../shared/Input';
import Select from '../../../shared/Select';
import Button from '../../../shared/Button';
import { FILTER_TYPES } from '../../../../utils/constants';
import styles from './HeaderFilters.module.css';

/**
 * @typedef {Object} HeaderFiltersProps
 * @property {string} filterType - Тип фильтра
 * @property {function} onFilterChange - Обработчик смены фильтра
 * @property {string} selectedAssignee - Выбранный исполнитель
 * @property {function} onAssigneeChange - Обработчик смены исполнителя
 * @property {Object[]} teamMembers - Список участников команды
 * @property {string} searchQuery - Поисковый запрос
 * @property {function} onSearchChange - Обработчик поиска
 */

/**
 * Компонент верхней панели с фильтрами
 * @param {HeaderFiltersProps} props
 * @returns {JSX.Element}
 */
function HeaderFilters({
  filterType,
  onFilterChange,
  selectedAssignee,
  onAssigneeChange,
  teamMembers = [],
  searchQuery,
  onSearchChange
}) {
  const assigneeOptions = [
    { value: 'all', label: 'Вся команда' },
    ...teamMembers.map(member => ({
      value: member.id,
      label: member.fullName
    }))
  ];

  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <div className={styles.filterButtons}>
          <Button
            variant={filterType === FILTER_TYPES.ALL ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => onFilterChange(FILTER_TYPES.ALL)}
          >
            Все задачи команды
          </Button>
          <Button
            variant={filterType === FILTER_TYPES.ONLY_MY ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => onFilterChange(FILTER_TYPES.ONLY_MY)}
          >
            Только мои задачи
          </Button>
        </div>
      </div>

      <div className={styles.filterGroup}>
        <Select
          label="Исполнитель"
          options={assigneeOptions}
          value={selectedAssignee}
          onChange={(e) => onAssigneeChange(e.target.value)}
          className={styles.assigneeSelect}
        />
      </div>

      <div className={styles.filterGroup}>
        <Input
          type="text"
          placeholder="Поиск по ID, названию или описанию..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>
    </div>
  );
}

export default HeaderFilters;