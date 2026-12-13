import styles from "./Modal.module.css";

function Modal({
  isOpen,
  onClose,
  onConfirm,
  onCancel,
  children,
  title,
  confirmText = "تأیید",
  cancelText = "لغو",
}) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm?.();
  };

  const handleCancel = () => {
    onCancel?.();
    onClose?.();
  };

  return (
    <div className={styles["modal-overlay"]} onClick={onClose}>
      <div
        className={styles["modal"]}
        role="dialog"
        aria-modal="true"
        aria-label={title || "پنجره محاوره‌ای"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["modal-header"]}>
          {title && <h3>{title}</h3>}

          <button
            className={styles["close-btn"]}
            onClick={onClose}
            aria-label="بستن"
            type="button"
          >
            &times;
          </button>
        </div>

        <div className={styles["modal-content"]}>{children}</div>

        <div className={styles["modal-actions"]}>
          <button
            className={styles["cancel-btn"]}
            onClick={handleCancel}
            type="button"
          >
            {cancelText}
          </button>

          <button
            className={styles["confirm-btn"]}
            onClick={handleConfirm}
            type="button"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
