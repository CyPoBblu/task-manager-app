import React, { useEffect, useRef, useState, useCallback } from 'react';
import Button from '../Button/Button';
import styles from './Modal.module.css';

/**
 * @typedef {Object} ModalProps
 * @property {boolean} isOpen - Открыто ли модальное окно
 * @property {function} onClose - Обработчик закрытия
 * @property {string} title - Заголовок
 * @property {React.ReactNode} children - Содержимое
 * @property {string} size - Размер (sm, md, lg, xl)
 * @property {function} onConfirm - Обработчик подтверждения
 * @property {string} confirmText - Текст кнопки подтверждения
 * @property {string} cancelText - Текст кнопки отмены
 * @property {boolean} showFooter - Показывать футер
 * @property {boolean} closeOnOverlayClick - Закрытие по клику на оверлей
 * @property {string} confirmVariant - Вариант кнопки подтверждения
 * @property {boolean} isLoading - Состояние загрузки
 */

function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  onConfirm,
  confirmText = 'Подтвердить',
  cancelText = 'Отмена',
  showFooter = true,
  closeOnOverlayClick = true,
  confirmVariant = 'primary',
  isLoading = false
}) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimeoutRef = useRef(null);

  // ===== ОБРАБОТЧИК ЗАКРЫТИЯ (СТАБИЛЬНАЯ ССЫЛКА) =====
  const handleClose = useCallback(() => {
    if (isLoading) return;
    setIsClosing(true);
    closeTimeoutRef.current = setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  }, [isLoading, onClose]);

  // ===== БЛОКИРОВКА СКРОЛЛА И ФОКУС =====
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 100);

      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${window.scrollY}px`;

      document.documentElement.classList.add(styles.modalOpen);
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';

      if (previousFocusRef.current) {
        setTimeout(() => {
          previousFocusRef.current?.focus();
        }, 100);
      }

      document.documentElement.classList.remove(styles.modalOpen);
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      document.documentElement.classList.remove(styles.modalOpen);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, [isOpen]);

  // ===== ОБРАБОТКА КЛАВИШ (ESCAPE, TAB) =====
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements && focusableElements.length > 0) {
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  // ===== КЛИК ПО ОВЕРЛЕЮ =====
  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget && !isLoading) {
      handleClose();
    }
  };

  // ===== ПОДТВЕРЖДЕНИЕ =====
  const handleConfirm = () => {
    if (onConfirm && !isLoading) {
      onConfirm();
    }
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div
      className={`${styles.modalOverlay} ${isClosing ? styles.modalClosing : ''}`}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      aria-describedby="modal-description"
    >
      <div
        className={`${styles.modalContainer} ${styles[size]} ${isClosing ? styles.modalContainerClosing : ''}`}
        ref={modalRef}
        tabIndex={-1}
      >
        {/* ===== ЗАГОЛОВОК ===== */}
        <div className={styles.modalHeader}>
          {title && (
            <h2 id="modal-title" className={styles.modalTitle}>
              {title}
            </h2>
          )}
          <button
            className={styles.modalCloseButton}
            onClick={handleClose}
            disabled={isLoading}
            aria-label="Закрыть модальное окно"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* ===== ТЕЛО ===== */}
        <div id="modal-description" className={styles.modalBody}>
          {children}
        </div>

        {/* ===== ФУТЕР ===== */}
        {showFooter && (
          <div className={styles.modalFooter}>
            <Button
              variant="secondary"
              onClick={handleClose}
              disabled={isLoading}
            >
              {cancelText}
            </Button>
            {onConfirm && (
              <Button
                variant={confirmVariant}
                onClick={handleConfirm}
                disabled={isLoading}
              >
                {isLoading ? 'Загрузка...' : confirmText}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;