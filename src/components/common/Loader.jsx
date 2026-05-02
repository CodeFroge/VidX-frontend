// src/components/common/Loader.jsx
import React from 'react';
import '../../styles/common/Loader.css'; // Assuming you have some styles for the Loader
const Loader = () => {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default Loader;
