import React from 'react';

const FullScreenLoader = ({ message = 'Loading...' }) => {
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column'
    }}>
      <div className="spinner-border text-primary" role="status" />
      <p className="mt-3">{message}</p>
    </div>
  );
};

export default FullScreenLoader;
