// src/components/common/Modal.jsx
import React from 'react';
import '../../styles/common/Modal.css';

const Modal = ({ id, title, children, footer, onClose }) => {
  return (
    <div className="custom-modal-overlay" onClick={onClose}>
      <div className="custom-modal-dialog" onClick={e => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">{children}</div>
          {footer && <div className="modal-footer">{footer}</div>}
        </div>
      </div>
    </div>
  );
};

export default Modal;
