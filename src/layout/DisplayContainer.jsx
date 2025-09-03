import React from 'react';

const DisplayContainer = ({ children }) => {
  return (
    <div className="w-full h-full overflow-auto">
      {children}
    </div>
  );
};

export default DisplayContainer;
