import React, { useState, useEffect } from 'react';
import Modal from '../../../shared/Modal/Modal';
import Input from '../../../shared/Input/Input';
import Button from '../../../shared/Button/Button';
import { generateUserId } from '../../../../utils/helpers';
import { memberValidators, hasErrors } from '../../../../utils/validators';
import './MemberCreationModal.module.css';

function MemberCreationModal({ isOpen, onClose, teamMembers = [], onMemberAdded }) {
  const [formData, setFormData] = useState({
    id: '',
    fullName: '',
    position: '',
    department: '',
    email: ''
  });

  const [errors, setErrors] = useState({});

  // Сброс формы при открытии
  useEffect(() => {
    if (isOpen) {
      setFormData({
        id: generateUserId(),
        fullName: '',
        position: '',
        department: '',
        email: ''
      });
      setErrors({});
    }
  }, [isOpen]);

  /**
   * Обработчик изменения полей формы
   */
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  /**
   * Валидация формы
   */
  const validateForm = () => {
    const newErrors = {};
    
    newErrors.fullName = memberValidators.fullName(formData.fullName);
    newErrors.position = memberValidators.position(formData.position);
    newErrors.department = memberValidators.department(formData.department);
    
    // Проверка на дубликат имени
    const existingMember = teamMembers.find(
      m => m.fullName.toLowerCase() === formData.fullName.toLowerCase()
    );
    if (existingMember) {
      newErrors.fullName = 'Участник с таким ФИО уже существует';
    }
    
    setErrors(newErrors);
    return !hasErrors(newErrors);
  };

  /**
   * Обработчик отправки формы
   */
  const handleSubmit = () => {
    if (!validateForm()) return;
    
    // Сохранение в localStorage
    const existingMembers = JSON.parse(localStorage.getItem('teamMembers') || '[]');
    const updatedMembers = [...existingMembers, formData];
    localStorage.setItem('teamMembers', JSON.stringify(updatedMembers));
    
    // Закрытие модального окна
    onClose();
    
    // Обновление данных
    if (onMemberAdded) {
      onMemberAdded();
    }
  };

  const canSubmit = () => {
    return Object.values(errors).every(err => !err) &&
           formData.fullName.trim() !== '' &&
           formData.position.trim() !== '' &&
           formData.department.trim() !== '';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Добавление участника"
      size="md"
      showFooter={false}
    >
      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <div className="formRow">
          <Input
            label="ФИО"
            placeholder="Введите полное имя"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            error={errors.fullName}
            required
          />
        </div>

        <div className="formRow">
          <Input
            label="Должность"
            placeholder="Введите должность"
            value={formData.position}
            onChange={(e) => handleChange('position', e.target.value)}
            error={errors.position}
            required
          />
        </div>

        <div className="formRow">
          <Input
            label="Подразделение"
            placeholder="Введите подразделение"
            value={formData.department}
            onChange={(e) => handleChange('department', e.target.value)}
            error={errors.department}
            required
          />
        </div>

        <div className="formRow">
          <Input
            label="Email (необязательно)"
            type="email"
            placeholder="Введите email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>

        <div className="formActions">
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Отмена
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!canSubmit()}
          >
            Добавить участника
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default MemberCreationModal;