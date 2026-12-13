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
  formId,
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
      <div className={styles["modal"]} onClick={(e) => e.stopPropagation()}>
        <div className={styles["modal-header"]}>
          {title && <h3>{title}</h3>}

          <button
            className={styles["close-btn"]}
            onClick={onClose}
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
            onClick={formId ? undefined : handleConfirm}
            type={formId ? "submit" : "button"}
            form={formId}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
