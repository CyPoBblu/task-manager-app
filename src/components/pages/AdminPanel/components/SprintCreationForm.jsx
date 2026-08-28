import React, { useState, useEffect, useRef } from 'react';
import Input from '../../../shared/Input/Input';
import Textarea from '../../../shared/Textarea/Textarea';
import Button from '../../../shared/Button/Button';
import { getWorkingDays, getTodayString, formatDate } from '../../../../utils/helpers';
import { sprintValidators, hasErrors, getActiveErrors } from '../../../../utils/validators';
import styles from './SprintCreationForm.module.css';

function SprintCreationForm({ 
  onSubmit, 
  initialData = null, 
  isLoading = false 
}) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    goal: initialData?.goal || '',
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || ''
  });

  const [errors, setErrors] = useState({});
  const [duration, setDuration] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isReset, setIsReset] = useState(false);
  
  const today = getTodayString();
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const days = getWorkingDays(formData.startDate, formData.endDate);
      setDuration(days);
      
      // Удалён availableWorkingDays
      
      const startError = sprintValidators.startDate(formData.startDate, today);
      const endError = sprintValidators.endDate(formData.endDate, formData.startDate);
      
      if (days === 0 && formData.startDate && formData.endDate) {
        setErrors(prev => ({
          ...prev,
          endDate: 'Спринт должен длиться минимум 1 рабочий день'
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          startDate: startError,
          endDate: endError
        }));
      }
    } else {
      setDuration(0);
    }
  }, [formData.startDate, formData.endDate, today]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsSubmitted(false);
    setIsReset(false);
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
    
    let error = null;
    if (field === 'name') {
      error = sprintValidators.name(value);
    } else if (field === 'goal') {
      error = sprintValidators.goal(value);
    } else if (field === 'startDate') {
      error = sprintValidators.startDate(value, today);
    } else if (field === 'endDate') {
      error = sprintValidators.endDate(value, formData.startDate);
    }
    
    if (error) {
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const isFormValid = () => {
    if (!formData.name?.trim() || !formData.goal?.trim() || 
        !formData.startDate || !formData.endDate) {
      return false;
    }
    if (hasErrors(errors)) return false;
    if (duration <= 0) return false;
    if (formData.name.length > 100) return false;
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    const newErrors = {};
    newErrors.name = sprintValidators.name(formData.name);
    newErrors.goal = sprintValidators.goal(formData.goal);
    newErrors.startDate = sprintValidators.startDate(formData.startDate, today);
    newErrors.endDate = sprintValidators.endDate(formData.endDate, formData.startDate);
    
    if (duration === 0 && formData.startDate && formData.endDate) {
      newErrors.endDate = 'Спринт должен длиться минимум 1 рабочий день';
    }
    
    setErrors(newErrors);
    
    if (hasErrors(newErrors)) {
      const firstErrorField = Object.keys(getActiveErrors(newErrors))[0];
      const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      return;
    }
    
    onSubmit({
      name: formData.name.trim(),
      goal: formData.goal.trim(),
      duration: duration,
      startDate: formData.startDate,
      endDate: formData.endDate
    });
  };

  const handleReset = () => {
    setIsReset(true);
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        goal: initialData.goal || '',
        startDate: initialData.startDate || '',
        endDate: initialData.endDate || ''
      });
    } else {
      setFormData({
        name: '',
        goal: '',
        startDate: '',
        endDate: ''
      });
    }
    setErrors({});
    setDuration(0);
    setIsSubmitted(false);
    
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formRow}>
        <Input
          ref={nameInputRef}
          name="name"
          label="Имя спринта"
          placeholder="Введите название спринта (мин. 3 символа)"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          error={isSubmitted ? errors.name : null}
          required
          maxLength="100"
        />
        <div className={styles.fieldHint}>
          {formData.name.length}/100 символов
          {formData.name.length >= 3 && ' ✅'}
        </div>
      </div>

      <div className={styles.formRow}>
        <Textarea
          name="goal"
          label="Цель спринта"
          placeholder="Опишите цель спринта (мин. 5 символов)"
          value={formData.goal}
          onChange={(e) => handleChange('goal', e.target.value)}
          error={isSubmitted ? errors.goal : null}
          required
          rows={3}
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.dateFields}>
          <div className={styles.dateField}>
            <Input
              name="startDate"
              type="date"
              label="Дата начала"
              value={formData.startDate}
              onChange={(e) => handleChange('startDate', e.target.value)}
              error={isSubmitted ? errors.startDate : null}
              required
              min={today}
            />
          </div>
          <div className={styles.dateField}>
            <Input
              name="endDate"
              type="date"
              label="Дата окончания"
              value={formData.endDate}
              onChange={(e) => handleChange('endDate', e.target.value)}
              error={isSubmitted ? errors.endDate : null}
              required
              min={formData.startDate || today}
            />
          </div>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.durationField}>
          <label className={styles.durationLabel}>Длительность спринта</label>
          <div className={styles.durationDisplay}>
            <span className={`${styles.durationValue} ${duration > 0 ? styles.valid : styles.invalid}`}>
              {duration > 0 ? `${duration} рабочих дней` : '—'}
            </span>
            {duration > 0 && (
              <span className={styles.durationHint}>
                📅 {formatDate(formData.startDate)} — {formatDate(formData.endDate)}
              </span>
            )}
            {duration === 0 && formData.startDate && formData.endDate && (
              <span className={styles.durationWarning}>
                ⚠️ Спринт должен длиться минимум 1 рабочий день
              </span>
            )}
          </div>
        </div>
      </div>

      {formData.startDate && formData.endDate && duration > 0 && !isReset && (
        <div className={styles.sprintPreview}>
          <h4 className={styles.previewTitle}>📋 Предпросмотр спринта</h4>
          <div className={styles.previewRow}>
            <span className={styles.previewLabel}>Название:</span>
            <span className={styles.previewValue}>{formData.name || '—'}</span>
          </div>
          <div className={styles.previewRow}>
            <span className={styles.previewLabel}>Цель:</span>
            <span className={styles.previewValue}>{formData.goal || '—'}</span>
          </div>
          <div className={styles.previewRow}>
            <span className={styles.previewLabel}>Длительность:</span>
            <span className={styles.previewValue}>{duration} рабочих дней</span>
          </div>
          <div className={styles.previewRow}>
            <span className={styles.previewLabel}>Период:</span>
            <span className={styles.previewValue}>
              {formatDate(formData.startDate)} — {formatDate(formData.endDate)}
            </span>
          </div>
        </div>
      )}

      <div className={styles.formActions}>
        <Button
          type="button"
          variant="secondary"
          onClick={handleReset}
          disabled={isLoading}
        >
          Отмена
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={!isFormValid() || isLoading}
          className={styles.submitButton}
        >
          {isLoading ? 'Создание...' : initialData ? 'Обновить спринт' : '🚀 Создать спринт'}
        </Button>
      </div>
    </form>
  );
}

export default SprintCreationForm;