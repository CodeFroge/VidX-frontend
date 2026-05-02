import React from 'react';

const Input = ({ label, name, type = 'text', value, onChange, placeholder }) => {
  return (
    <>
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder || `Enter ${label}`}
      />
    </>
  );
};

export default Input;
