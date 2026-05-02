import React from 'react';

const Spinner = ({ message = 'Loading...' }) => {
  return (
    <div style={{
      width: '100%',
      height: '200px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column'
    }}>
      <div className="spinner-border text-secondary" role="status" />
      <p className="mt-2">{message}</p>
    </div>
  );
};

export default Spinner;
