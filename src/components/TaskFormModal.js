function TaskFormModal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
        <div className="modal-content">
            {children}
            <button className="modal-close-btn" onClick={onClose}>
                Cancel
            </button>
        </div>
    </div>
  );
}

export default TaskFormModal;