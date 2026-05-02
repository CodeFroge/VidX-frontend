// src/components/layout/Footer.jsx
import React from 'react';
import '../../styles/layout/Footer.css'; // Assuming you have some styles for the Footer
const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-auto">
      <small>&copy; {new Date().getFullYear()} YouTube Clone. All rights reserved.</small>
    </footer>
  );
};

export default Footer;
