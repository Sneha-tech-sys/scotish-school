import { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title = 'Modal', children, mainClass = '' }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isOpen) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={`${mainClass || ""}`}>
      <div
        className="modal-backdrop"
        onClick={onClose}
      ></div>

      <div className="modal-popup">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              className="btn btn-close-modal"
              onClick={onClose}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <div className="modal-body">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
