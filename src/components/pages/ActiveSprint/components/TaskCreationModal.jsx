import React, { useState, useEffect } from 'react';
import Modal from '../../../shared/Modal/Modal';
import Input from '../../../shared/Input/Input';
import Textarea from '../../../shared/Textarea/Textarea';
import Select from '../../../shared/Select/Select';
import MultiSelect from '../../../shared/MultiSelect/MultiSelect';
import Button from '../../../shared/Button/Button';
import { generateTaskId, formatTime } from '../../../../utils/helpers';
import { taskValidators, hasErrors } from '../../../../utils/validators';
import { getRemainingSprintHours } from '../../../../utils/dateUtils';
import styles from './TaskCreationModal.module.css';

function TaskCreationModal({
  isOpen,
  onClose,
  onSubmit,
  teamMembers = [],
  currentUser,
  sprint
}) {
  const [formData, setFormData] = useState({
    id: generateTaskId(),
    title: '',
    subtitle: '',
    assignee: '',
    estimatedHours: '',
    description: '',
    comments: '',
    watchers: []
  });

  const [errors, setErrors] = useState({});
  const [remainingTimeAfterAdd, setRemainingTimeAfterAdd] = useState(null);
  const [sprintRemainingHours, setSprintRemainingHours] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const assigneeOptions = teamMembers
    .filter(member => member.id !== currentUser?.id)
    .map(member => ({
      value: member.id,
      label: member.fullName
    }));

  const watcherOptions = teamMembers.map(member => ({
    value: member.id,
    label: member.fullName
  }));

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        id: generateTaskId(),
        assignee: ''
      }));
      setErrors({});
      setRemainingTimeAfterAdd(null);
      setIsSubmitted(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (sprint) {
      const remaining = getRemainingSprintHours(sprint.startDate, sprint.endDate);
      setSprintRemainingHours(remaining);
    }
  }, [sprint]);

  useEffect(() => {
    const hours = Number(formData.estimatedHours);
    if (hours > 0 && sprintRemainingHours > 0) {
      const remaining = sprintRemainingHours - hours;
      if (remaining >= 0) {
        setRemainingTimeAfterAdd(remaining);
        if (errors.estimatedHours?.includes('Недостаточно')) {
          setErrors(prev => ({ ...prev, estimatedHours: null }));
        }
      } else {
        setRemainingTimeAfterAdd(null);
        setErrors(prev => ({
          ...prev,
          estimatedHours: 'Недостаточно времени в спринте'
        }));
      }
    } else {
      setRemainingTimeAfterAdd(null);
    }
  }, [formData.estimatedHours, sprintRemainingHours, errors.estimatedHours]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsSubmitted(false);
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }

    if (field === 'assignee' && value === currentUser?.id) {
      setErrors(prev => ({
        ...prev,
        assignee: 'Нельзя назначить задачу самому себе'
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    newErrors.title = taskValidators.title(formData.title);
    newErrors.subtitle = taskValidators.subtitle(formData.subtitle);
    newErrors.assignee = taskValidators.assignee(formData.assignee);
    newErrors.estimatedHours = taskValidators.estimatedHours(formData.estimatedHours);
    newErrors.description = taskValidators.description(formData.description);
    
    if (formData.assignee === currentUser?.id) {
      newErrors.assignee = 'Нельзя назначить задачу самому себе';
    }
    
    if (formData.comments && formData.comments.trim().length > 0) {
      newErrors.comments = taskValidators.comments(formData.comments);
    }
    
    const hours = Number(formData.estimatedHours);
    if (hours > 0 && sprintRemainingHours > 0) {
      const remaining = sprintRemainingHours - hours;
      if (remaining < 0) {
        newErrors.estimatedHours = 'Недостаточно времени в спринте';
      }
    }
    
    setErrors(newErrors);
    return !hasErrors(newErrors);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    if (!validateForm()) return;

    const hours = Number(formData.estimatedHours);
    const taskData = {
      ...formData,
      estimatedHours: hours,
      formattedTime: formatTime(hours),
      author: currentUser?.id || '',
      status: 'To Do',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSubmit(taskData);
    onClose();
  };

  const canSubmit = () => {
    const hasErrorsInForm = Object.values(errors).some(err => err !== null && err !== undefined);
    if (hasErrorsInForm) return false;
    
    const hours = Number(formData.estimatedHours);
    if (hours <= 0) return false;
    
    if (!formData.title.trim() || !formData.subtitle.trim() || 
        !formData.assignee || !formData.description.trim()) {
      return false;
    }
    
    if (formData.assignee === currentUser?.id) {
      return false;
    }
    
    return true;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="➕ Создание задачи"
      size="lg"
      showFooter={false}
    >
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.idContainer}>
          <span className={styles.idLabel}>ID</span>
          <span className={styles.idValue}>{formData.id}</span>
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.fieldWrapper}>
            <Input
              name="title"
              label="Заголовок"
              placeholder="Например: Реализовать авторизацию"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              error={isSubmitted ? errors.title : null}
              required
            />
          </div>
          <div className={styles.fieldWrapper}>
            <Input
              name="subtitle"
              label="Подзаголовок"
              placeholder="Краткое описание задачи"
              value={formData.subtitle}
              onChange={(e) => handleChange('subtitle', e.target.value)}
              error={isSubmitted ? errors.subtitle : null}
              required
            />
          </div>
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.fieldWrapper}>
            <Select
              name="assignee"
              label="Исполнитель"
              options={assigneeOptions}
              value={formData.assignee}
              onChange={(e) => handleChange('assignee', e.target.value)}
              error={isSubmitted ? errors.assignee : null}
              required
            />
            {assigneeOptions.length === 0 && (
              <div className={styles.noAssigneesWarning}>
                ⚠️ Нет доступных исполнителей (все пользователи уже имеют задачи или вы единственный участник)
              </div>
            )}
          </div>
          <div className={styles.fieldWrapper}>
            <Input
              name="estimatedHours"
              type="number"
              label="Часы"
              placeholder="Время в часах"
              value={formData.estimatedHours}
              onChange={(e) => handleChange('estimatedHours', e.target.value)}
              error={isSubmitted ? errors.estimatedHours : null}
              required
              min="1"
            />
            {formData.estimatedHours && Number(formData.estimatedHours) > 0 && (
              <div className={styles.timeBadgeWrapper}>
                <span className={styles.timeBadge}>
                  ⏱ {formatTime(Number(formData.estimatedHours))}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.rowFull}>
          <div className={styles.fieldWrapper}>
            <Textarea
              name="description"
              label="Описание"
              placeholder="Подробное описание задачи (минимум 40 символов)"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              error={isSubmitted ? errors.description : null}
              required
              rows={3}
            />
            <div className={styles.charCounter}>
              <span className={formData.description.length >= 40 ? styles.charOk : ''}>
                {formData.description.length} / 40 символов
                {formData.description.length >= 40 && ' ✅'}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.fieldWrapper}>
            <Textarea
              name="comments"
              label="Комментарии (необязательно)"
              placeholder="Дополнительные комментарии (мин. 40 символов, если заполнено)"
              value={formData.comments}
              onChange={(e) => handleChange('comments', e.target.value)}
              error={isSubmitted ? errors.comments : null}
              rows={2}
            />
            {formData.comments && (
              <div className={styles.charCounter}>
                <span className={formData.comments.length >= 40 ? styles.charOk : ''}>
                  {formData.comments.length} / 40 символов
                  {formData.comments.length >= 40 && ' ✅'}
                </span>
              </div>
            )}
          </div>
          <div className={styles.fieldWrapper}>
            <MultiSelect
              name="watchers"
              label="Наблюдатели"
              options={watcherOptions}
              value={formData.watchers}
              onChange={(value) => handleChange('watchers', value)}
              placeholder="Выберите наблюдателей"
            />
          </div>
        </div>

        {sprint && (
          <div className={styles.sprintBar}>
            <span className={styles.sprintBarIcon}>🚀</span>
            <span className={styles.sprintBarLabel}>Осталось в спринте:</span>
            <span className={styles.sprintBarValue}>{formatTime(sprintRemainingHours)}</span>
            
            {remainingTimeAfterAdd !== null && (
              <>
                <span className={styles.sprintBarDivider}>|</span>
                <span className={styles.sprintBarLabel}>✅ После добавления:</span>
                <span className={styles.sprintBarSuccess}>{formatTime(remainingTimeAfterAdd)}</span>
              </>
            )}
            
            {errors.estimatedHours && errors.estimatedHours.includes('Недостаточно') && (
              <span className={styles.sprintBarError}>⚠ {errors.estimatedHours}</span>
            )}
          </div>
        )}

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!canSubmit() || assigneeOptions.length === 0}
          >
            🚀 Создать задачу
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default TaskCreationModal;