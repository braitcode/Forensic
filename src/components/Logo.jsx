import React from 'react';
import logoo from '../assets/images/logoo.jpeg';

const Logo = () => {
  return (
    <div className="flex items-center space-x-3">
      {/* Logo Image */}
      <img src={logoo} alt="Logo" className="h-14 w-14" />
      
      {/* Logo Text */}
      <h1 className="translate scale-110 font-bold text-primary-600 text-white">Recovery Center channels</h1>
    </div>
  );
};

export default Logo;
